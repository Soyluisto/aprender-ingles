// Zona 13: The Unmoored Isles of Harrowgale (sin DOM). El formato está explicado en world-data.js.
// Un texto puede ser una frase o dos versiones: [fácil (A1-B1), completa (B2-C2)]. Las opciones escritas de las charlas también: { easy, full }.

const MOLL = {
  name: "Moll Corrigill, shipwright", sprite: "npc_moll",
  persona: "She repairs flying boats in Patchwork Yard. Loud, warm, with nails in her mouth. She has an old ferry, the Stubborn Margery, which stopped working nine years ago and doesn't like talk about her age. The boat needs three things: cloth for the sail, from the Kiteflats; a ripe lightning bolt from Thunder Orchard to wake her up; and a pilot who does exactly what the orders say. 'Slow down', 'go down' and 'break down' are very different, and the last pilot mixed them up. Slantwick leans more every day and 41 people live there. Moll can't fly: she has a bad leg.",
};
const BETTANY = {
  name: "Bettany Crook, innkeeper", sprite: "npc_bettany",
  persona: "She runs the Upside Inn, which was built upside down. Friendly and very curious: she tells everything to everybody and wants to know what is in the player's box. The player is taking a fragile weather glass to Halfway Acre and mustn't say what it is, or the harbour would panic. She knows the routes: the short one, past the Doldrum Shelf, shakes boats to pieces; the gentle one goes by the Corsairs' Raft and then past Broodcliff. Pirates always want something, but Captain Sabeth Drabb keeps her word. If the player tells her what is in the box, she gasps and tells three tables.",
};
const PERRIN = {
  name: "Perrin Loft, kite herder", sprite: "npc_perrin",
  persona: "Looks after the wild kites on the Kiteflats. Slow and gentle, speaks to the kites more than to people, and knows every kite. When the player shows a small mended kite with knots in its tail and a smell of rice paste, Perrin explains: kites brought up on rice always fly back to whoever feeds them, so somebody lets it go from a ship, with knots as a message, and it flies to its other home, the Corsairs' Raft. In spring Perrin sold two like it to a woman from the mail ship with flour on her arms, and didn't ask her name. Perrin answers exactly what is asked.",
};
const SABETH = { name: "Captain Sabeth Drabb, corsair", sprite: "npc_sabeth" };
const ISAURA = { name: "Captain Isaura Penhallow", sprite: "npc_isaura" };
const ODALIND = { name: "Odalind Reeve, measurer", sprite: "npc_odalind" };

// ---------------------------------------------------------------- semijefes y boss
export const BECALMER = { name: "The Becalmer", sprite: "boss_becalmer", trait: "tough" };
export const NESTER = { name: "The Hull-Nester", sprite: "boss_nester", trait: "fierce" };
const EVERALOFT = {
  name: "Old Everaloft", sprite: "boss_everaloft", hp: 500, atk: 33,
  phases: [{ at: 1, shell: 0.55 }, { at: 0.67, flood: 0.08, text: "He breathes in, and the storm goes with it. Then he lets it out. Lightning runs along every chain, and every piece of metal you are wearing sings.", dry: "He breathes in, and your hair stands up. You know what that means. You let go of everything that is made of metal and get down, and the lightning goes over you, and into a chain, and away." }, { at: 0.34 }],
  floodText: "Lightning runs along the chains", stunText: "“Hold on tight!” shouts Wilf Dunnock. Six corsairs pull on the cable. For one moment the biggest thing in the sky can't get off the ground.",
  rage: { at: 0.34, topics: [], text: "“I took you UP!” he roars. “Eleven islands! Three hundred years! And did anybody ever look up and say thank you?” Four chains break together. Far below, an island begins to lean." },
  finishers: ["let go / hold on", "take off / touch down", "run out of / give up"],
  mood: { sabeth: { show: { hp: 0.9 }, keep: { atk: 0.9 } } },
};

const FOES = {
  harpy: ["Storm Harpy", "storm_harpy", "fierce"], corsair: ["Sky Corsair", "sky_corsair"], mage: ["Corsair Storm-Mage", "corsair_mage", "fierce"], air: ["Air Elemental", "air_elemental", "leech"],
  drake: ["Cloud Drake", "cloud_drake", "tough"], beast: ["Sky Beast", "sky_beast", "leech"], shrike: ["Razor Shrike", "razor_shrike", "fierce"], duelist: ["Windward Duelist", "windward_duelist", "armoured"],
  raiju: ["Raiju", "raiju", "tough"], gremlin: ["Gremlin", "gremlin"],
};
const { harpy, corsair, mage, air, drake, beast, shrike, duelist, raiju, gremlin } = FOES;

export const HARROW = {
  name: "The Unmoored Isles of Harrowgale", dungeon: "vault", level: 18, map: "img/world-harrow.png", theme: "wild", start: "lastrope_quay",
  intro: "Islands that float over a sea of storms, and live by their flying boats. Since spring they have been falling, one every few weeks, and nobody knows why. The neighbours are leaving, the corsairs attack the mail, and the quay already asks for the money before you get on.",
  points: {
    lastrope_quay: { name: "Lastrope Quay", icon: "ui_home", x: 52.9, y: 89, text: "The main harbour. There is a crane, a queue, and a price list that somebody is changing while you read it.",
      later: [["load", "twice", "The main harbour. People from Slantwick sell jam here now. They won't let you pay."], ["load", "drop", "The main harbour. People from Slantwick wait in line for bread. They nod at you. They are alive, and it is expensive."]] },
    patchwork_yard: { name: "Patchwork Yard", icon: "gate_forge", x: 16.2, y: 83, daily: true, foes: [gremlin, shrike], text: "They mend boats here that nobody else would touch. Some of the boats are grateful." },
    second_opinion: { name: "The Second Opinion", icon: "ui_talk", x: 86, y: 87.5, daily: true, foes: [corsair, shrike], text: "The mail ship. The crew say good morning to you, and then they look at one another." },
    kiteflats: { name: "The Kiteflats", icon: "ui_mistakes", x: 17, y: 59.5, daily: true, foes: [drake, beast], text: "A golden field where wild kites eat the wind. If you stand still, they come and sniff at your hat." },
    upside_inn: { name: "The Upside Inn", icon: "door", x: 53, y: 62.5, daily: true, foes: [air, gremlin], text: "The sign hangs upside down, and so do the hooks, the stove and the regulars. The builder held the plans the wrong way up." },
    corsairs_raft: { name: "The Corsairs' Raft", icon: "ui_mistakes", x: 86.2, y: 61.5, daily: true, foes: [corsair, mage], text: "Five stolen ships, tied together. It isn't elegant, but nobody has ever asked for one of them back." },
    doldrum_shelf: { name: "The Doldrum Shelf", icon: "well_dry", x: 53, y: 35, daily: true, foes: [beast, mage], text: "A flat grey piece of nothing, where the air has died. A small boat has been arriving here since Tuesday." },
    thunder_orchard: { name: "Thunder Orchard", icon: "ui_mistakes", x: 16.8, y: 35.2, daily: true, foes: [raiju], text: "Trees of grey metal. The fruit is lightning, and it is ripe when it hums." },
    broodcliff: { name: "Broodcliff", icon: "ui_mistakes", x: 86.2, y: 30.5, daily: true, foes: [harpy], text: "Two nests, each as big as a dance floor, made of masts and handrails. Something has been collecting ships." },
    slantwick: { name: "Slantwick", icon: "door", x: 17, y: 12.8, daily: true, foes: [air, duelist], text: "A village that leans. They serve the soup with a piece of wood under the plate, and marbles are forbidden." },
    halfway_acre: { name: "Halfway Acre", icon: "ui_mistakes", x: 87, y: 11.5, daily: true, foes: [harpy, gremlin], text: "Half an island. It fell in April, and then, for no reason at all, it stopped." },
    topmost_ledge: { name: "The Topmost Ledge", icon: "trap", over: "shrine", x: 53.5, y: 11.8, lair: true, text: "The highest rock of all, above the clouds. The air is thin, and somebody up here is breathing it.",
      later: [["last", "chain", "The highest rock of all. There is a hut now, with a stove, and somebody is always awake in it. They say good morning to him."], ["last", "loose", "The highest rock of all, empty. On clear days there is a very small dot, very high up, and it is singing."]] },
  },
  // Caminos: [de, a, puntos pequeños entre medias, trazado en píxeles del mapa de 384x512]. Los puentes vienen en el dibujo; lo demás son rocas sueltas en el aire.
  roads: [
    ["lastrope_quay", "patchwork_yard", 1, [[133, 432]]], ["lastrope_quay", "upside_inn", 1], ["lastrope_quay", "second_opinion", 1, [[268, 462]]], ["patchwork_yard", "kiteflats", 1], ["kiteflats", "upside_inn", 1, [[133, 312]]],
    ["kiteflats", "thunder_orchard", 0], ["upside_inn", "corsairs_raft", 1, [[268, 312]]], ["second_opinion", "corsairs_raft", 0], ["upside_inn", "broodcliff", 1, [[276, 250]]], ["corsairs_raft", "broodcliff", 0], ["thunder_orchard", "doldrum_shelf", 1],
    ["doldrum_shelf", "upside_inn", 0], ["doldrum_shelf", "broodcliff", 1], ["thunder_orchard", "slantwick", 0], ["broodcliff", "halfway_acre", 0], ["slantwick", "topmost_ledge", 1, [[134, 94]]], ["halfway_acre", "topmost_ledge", 1, [[268, 90]]],
  ],
  quests: ["m13_1", "m13_2", "m13_3", "m13_4", "m13_5"],
  elites: [
    { ...BECALMER, at: "doldrum_shelf", text: "The wind stops. Then you see where it is going. A creature as big as a church, made of pale air, is sitting on the edge of the rock with its mouth open, and it is drinking. In its hand there is a small boat, like a biscuit. It hasn't noticed you yet. You can hold your breath and go back, or you can take off its supper." },
    { ...NESTER, at: "broodcliff", text: "The bird is so big that you took her for a hill. She has a ship's bell round one foot, and half a ship under her. When she turns her head to look at you, first with one eye and then with the other, you feel exactly like a worm. She isn't leaving the nest. You can back off slowly, or you can stand up to her." },
  ],
  lair: { at: "topmost_ledge", after: "m13_4", foe: EVERALOFT, power: 1.36, go: "Climb up to the Topmost Ledge",
    pending: "The islands aren't safe because of what is going on at",
    text: "Above the clouds the sky is black, and full of stars. A dragon is lying round the top of the rock. He is as long as a town. Hundreds of thin chains go from his back down into the clouds. He is biting through one of them, thoughtfully, like somebody opening a letter.",
    warning: "This fight is much harder than anything else in Harrowgale, and almost nobody wins the first time. If you fall, you wake up in Vell.",
    prep: {
      scale: { effect: "shell", at: "halfway_acre", yes: "You know where the chains go in: there the scales never close. That is where you'll hit him.", no: "His scales are as hard as an anchor. At Halfway Acre there is a piece of something that came down with the island.", again: "Look at the end of the chain again", text: "The broken chain is still lying in the grass, with a purple scale on it as big as a door. You turn it over.", won: "On the inside there is a hole, and round the hole it is as soft as a glove. That's the place.", lost: "It falls on you. It is still very hard on the outside." },
      storm: { effect: "flood", at: "thunder_orchard", yes: "You know what to do when your hair stands up: let go of the metal, and get down.", no: "He can send lightning down every chain. In Thunder Orchard they have a rule about that, and they are still alive.", again: "Read the pickers' rule again", text: "The board with the rules of the orchard is still there, a little burnt. You go over it once more.", won: "Hair up: let go, get down, wait for the bang. You practise until the trees laugh at you.", lost: "You hold on to the ladder. The ladder is made of metal. So that is why it's a rule." },
      wilf: { effect: "stun", when: ["wilf", "decoy"], yes: "Wilf Dunnock and six corsairs have come up with you, with half a mile of ship's cable. When he gets angry they'll tie him down for a moment, and he will lose a blow.", no: "The corsairs have the only cable that could hold him, and they have no reason to help you." },
      sabeth: { when: ["sabeth", "show"], yes: "Captain Drabb knew in time, and she has tied up three of the islands with her own cable. He has less to pull against, and he is weaker.", no: "Nobody else knows what is happening up here. But Odalind Reeve has trusted you with the Weeping Glass: it tells you where each blow is coming from, and every blow hurts less." },
    },
    end: { save: "last", npc: { name: "Old Everaloft", sprite: "boss_everaloft" },
      text: [`He puts his great head down on the rock. Close up, he is very old. There is moss between the horns.

“I only wanted to go UP,” he says. “When I was young I made a deal. They tied the islands to me, and I held them, and I could fly higher than anybody. But they built. Houses. Orchards. An inn! And every year I was a little lower. So this spring I let one go, a small one. And I went UP, a whole metre! You can't imagine.

“I ran out of small ones,” he says. He doesn't look at you.

Below, through a hole in the clouds, you can see all the islands, each at the end of its chain. They look like washing. In Slantwick somebody is ringing a bell.

“Well?” he says. “Go on. Put them back on, or take them off. I'm too tired to do either.”`,
      `He puts his enormous head down on the rock. Seen from close up, he is older than you thought. There is moss growing between his horns.

“I only ever wanted to fly higher,” he says. “When I was young, I made a deal. People tied their islands to me with chains, and I held them up, and in return I could fly higher than anybody alive. But then they didn't stop building. Houses, orchards. An inn! Every year the weight pulled me down a little. So this spring I let one island go. Just a small one. And I went up almost a yard. You cannot imagine how good it felt.

“And then there were no more small ones.” He doesn't quite look at you.

Through a hole in the clouds you can see all the islands far below, each one hanging on its chains, like washing on a line. A bell is ringing in Slantwick.

“Do it, then,” he says. “Chain me up again or set me free. I'm too tired to do either of them myself.”`,
          `He lets his enormous head down onto the rock. He's older than you'd thought, seen from close to. There's moss growing between the horns.

“All I ever wanted was to go up,” he says. “I was young, and I struck a bargain. They hitched their islands on to me, and I held them, and in return I could go higher than anyone alive. Only then they would keep building. Houses, orchards. An inn! And each year it brought me down a bit. So this spring I let one go. Just a little one. And up I went, a good yard. You've no idea what it was like.

“And then I ran out of little ones.” He doesn't quite meet your eye.

Through a gap in the clouds you can see them all below you, each hanging on its chain, like somebody's washing. A bell's ringing in Slantwick.

“Go on, then,” he says. “Hitch me up again or cut me loose. I've not got the strength for either.”`],
      question: "What do you do?",
      choices: [
        { id: "chain", text: "Put the chains back on, and never leave him alone again.", result: "It takes nine days, and he holds still. This time there is a list on the wall of the quay: two people every night, up on the ledge, with a stove and something to read aloud. He likes stories about eagles. In summer they find out that if you say “Thank you” to him, just that, he goes up a whole metre by himself.", gift: { shards: 11, items: ["amulet"] } },
        { id: "loose", text: "Tie the islands together, and take off his chains.", result: "They tie island to island, with every rope in the sky, and then they take out the last pin. For a moment nothing happens. Then he goes UP. He goes up like a cork, and like a lark, and he is shouting something, and it is only when he is as small as a star that somebody understands the word: “WHEEEEE.” The islands come down a little, all together, and stop. The air is warmer here. Slantwick is flat. Nobody can walk straight.", gift: { shards: 18 } },
      ] },
  },
};

export const HARROW_QUESTS = {
  m13_1: {
    code: "M13-1", bestAt: 5, title: "The Stubborn Margery Flies Again", kind: "Repair and rescue", minutes: 15,
    about: "A village is about to slide off its island. Mend an old boat, learn to fly it, and get everybody out.",
    intro: [`Hunter,

In Harrowgale the islands float in the sky. Please don't ask me how. They have always done it, until this spring. Now they are falling, one after another.

The next one will be Slantwick. The village leans more every day. Last week the soup ran off the tables. This week it was a table. Forty-one people live there, and no captain wants to go near the place.

There is one boat that is free: the Stubborn Margery. She is ninety years old, and she retired nine years ago. The shipwright, Moll Corrigill, says that she can fix her up, if somebody brings the parts.

Then somebody will have to fly her. In that sky, one small word makes the difference between landing and falling. Listen carefully to the orders.`,
      `Hunter,

In Harrowgale the islands float in the sky. They have always done it, and people had stopped asking why. But this spring they started to fall.

It looks as if the next one will be the village of Slantwick. It leans to one side, a bit more every day. Last week the soup was sliding off the tables, and this week the tables are sliding. Forty-one people live there, and no captain in the harbour wants to go near it.

The only free boat is an old flying ferry called the Stubborn Margery. She is ninety years old, and nine years ago she stopped working. Moll Corrigill, who builds and repairs boats, thinks that she can fix her, if somebody brings the parts.

After that somebody will have to fly her. Be careful with small words up there. “Slow down”, “go down” and “break down” all have “down” in them, but they mean very different things.`,
          `Hunter,

The islands of Harrowgale stay up in the air, and always have, and people had stopped wondering about it. Then this spring they began to come down.

It looks as though Slantwick will be next. It leans, and it leans a little further every day. Last week the soup was sliding off the tables, and this week it's the tables. There are forty-one people up there, and not a captain in the harbour who'll go near it.

The only boat going spare is a ferry by the name of the Stubborn Margery, who's ninety, and was laid up nine years ago. Moll Corrigill at the yard reckons that she could be done up, if somebody were to turn up with the parts.

After which somebody will have to take her out. You'll find that a good deal hangs on the little words up there. “Slow down”, “go down” and “break down” have only the one word in common, and it isn't the important one.`],
    steps: [
      { type: "talk", at: "patchwork_yard", npc: MOLL, go: "Speak to Moll Corrigill at Patchwork Yard",
        scene: "In a shipyard, under an old flying ferry covered in patches. Moll Corrigill explains what the Stubborn Margery needs in order to fly again, so that the player can rescue the village of Slantwick.",
        open: ["“Don't say ‘old’!” shouts somebody under the boat. “She can HEAR you!” A woman comes out, with six nails in her mouth. “She's EXPERIENCED,” she says.",
          "“Don't talk about her age!” shouts a voice from under the boat. “She can hear everything!” A woman slides out on her back with six nails between her teeth. “We don't say ‘old’,” she explains. “We say ‘experienced’.”",
          "“Mind what you say about her age!” calls a voice from under the hull. “She's got ears like a bat!” A woman slides out on her back, with half a dozen nails between her teeth. “We say ‘seasoned’,” she tells you."],
        goals: [
          { id: "fix", text: "Ask if she can repair the boat", rule: "The player has asked if the boat can be repaired or fly again." },
          { id: "parts", text: "Ask what she needs", rule: "The player has asked what parts or materials are needed, or where to find them." },
          { id: "fly", text: "Ask how to fly it", rule: "The player has asked how to fly the boat, or what the orders mean." },
        ],
        script: [
          { say: ["“You want to take her to SLANTWICK? Nobody goes there. The last captain didn't even land.”", "“You want to fly her to Slantwick? You must be crazy. The last man took one look at her and went home.”",
          "“You want to take her up to Slantwick? You must be off your head. The last fellow took one look and turned round.”"], options: {
            easy: [
              { text: "“Forty-one people live there. Can you fix her up?”", ok: true, why: "“Fix up”: repair, make ready to use again." },
              { text: "“Forty-one people live there. Can you fix up her?”", ok: false, why: "With a pronoun, it goes in the middle: “fix HER up”." },
              { text: "“Forty-one people live there. Can you to fix her up?”", ok: false, why: "After “can”, no “to”." }],
            mid: [
              { text: "“Forty-one people live there. Can you repair her?”", ok: true, why: "“Can you + verb?” asks for help or ability." },
              { text: "“Forty-one people live there. Can you to repair her?”", ok: false, why: "After “can” we use the verb without “to”." },
              { text: "“Forty-one people lives there. Can you repair her?”", ok: false, why: "“People” is plural: “live”." }],
            full: [
              { text: "“There are forty-one people up there. What would it take to do her up?”", ok: true, why: "“What would it take to…?”: what is necessary. And “do up”: repair and make nice." },
              { text: "“There are forty-one people up there. What would it take to do up her?”", ok: false, why: "A pronoun goes in the middle: “do her up”." },
              { text: "“There are forty-one people up there. What would it take for do her up?”", ok: false, why: "“What would it take TO do her up?”" }] } },
          { say: ["She looks at the boat. The boat creaks. “Forty-one,” says Moll. She spits out the nails. “She says yes. But she has run out of everything.”", "She looks up at the boat, and the boat makes a long, slow noise. “Forty-one,” says Moll, and she takes the nails out of her mouth. “All right, she will do it. But she needs almost everything.”",
          "She looks up at the boat. The boat lets out a long, thoughtful creak. “Forty-one,” says Moll, and she takes the nails out of her mouth. “She'll do it. Only she's run out of pretty well everything.”"], options: {
            easy: [
              { text: "“What do you need? I'll pick it up.”", ok: true, why: "“Pick up”: go and get something." },
              { text: "“What do you need? I'll pick up it.”", ok: false, why: "With “it”, the pronoun goes in the middle: “pick it up”." },
              { text: "“What you need? I'll pick it up.”", ok: false, why: "The question needs “do”: “What do you need?”" }],
            mid: [
              { text: "“What do you need? I'll get it.”", ok: true, why: "“I'll” + verb: a decision that you make now." },
              { text: "“What do you need? I get it.”", ok: false, why: "For an offer we use “I'll”." },
              { text: "“What you need? I'll get it.”", ok: false, why: "A question needs “do”: “what do you need?”" }],
            full: [
              { text: "“Tell me what you're after, and I'll go and round it up.”", ok: true, why: "“Be after” something: want it. “Round up”: bring together, like sheep." },
              { text: "“Tell me what are you after, and I'll go and round it up.”", ok: false, why: "Inside another sentence, normal order: “what you're after”." },
              { text: "“Tell me what you're after, and I'll go and round up it.”", ok: false, why: "“Round IT up.”" }] } },
          { say: ["“Cloth for the sail: the kites leave it all over the Kiteflats. And one ripe lightning bolt, from Thunder Orchard, to wake her up. Don't pick it up with your hands!”", "“Cloth for the sail, first. The wild kites drop it all over the Kiteflats. Then a bolt of lightning from Thunder Orchard. It must be a ripe one, or she won't wake up. And please, don't pick it with your bare hands.”",
          "“Sailcloth, for a start. The wild kites shed the stuff all over the Kiteflats. Then a bolt from Thunder Orchard, a ripe one, or she'll never start up. And for pity's sake don't pick it with your bare hands.”"], options: {
            easy: [
              { text: "“And how do I bring her down?”", ok: true, why: "“Bring down”: make something come down. It's the useful half of flying." },
              { text: "“And how do I bring down her?”", ok: false, why: "“Bring HER down.”" },
              { text: "“And how I bring her down?”", ok: false, why: "The question needs “do”: “How do I bring her down?”" }],
            mid: [
              { text: "“And how do I land?”", ok: true, why: "In a question “do” goes before the subject." },
              { text: "“And how I land?”", ok: false, why: "The question needs “do”: “how do I land?”" },
              { text: "“And how do I to land?”", ok: false, why: "After “do I” we use the verb without “to”." }],
            full: [
              { text: "“And once we've taken off, how do I touch down again?”", ok: true, why: "“Take off” and “touch down”: the two ends of a flight. You want both." },
              { text: "“And once we've taken out, how do I touch down again?”", ok: false, why: "Boats and planes “take OFF”. You “take out” the rubbish." },
              { text: "“And once we'll have taken off, how do I touch down again?”", ok: false, why: "After “once”, present perfect: “once we've taken off”." }] } },
        ],
        end: ["Moll gives you a very old card with the orders on it. “Do EXACTLY what it says,” she says. “The last pilot read ‘slow down’, and he went down. He didn't slow down at all.” She puts a hand on the boat. “Off you go. I'll warm her up.” The boat makes a small noise, and Moll goes red. “She says that you've got nice boots,” she says.",
          "Moll gives you an old card with the orders for flying the boat. “Do what it says, not what you think it says,” she tells you. “Our last pilot read ‘slow down’ and went down. I must say that he did it very quickly.” She touches the side of the boat. “Go on. I will get her ready.” The boat makes a little noise, and Moll turns red. “She says that she likes your boots,” she says.",
          "Moll hands you a card of orders, soft with age. “Do what it says and not what you think it says,” she tells you. “Our last pilot saw ‘slow down’ and went down. I'll give him this, he wasn't slow about it.” She pats the hull. “Off with you, then. I'll be warming her up.” There's a creak from the boat, and Moll goes pink. “She says she likes your boots,” she says."],
        fail: "The boat groans from one end to the other. “She didn't get that,” says Moll. “No more did I. Take a run at it and have another go.”" },
      { type: "fight", at: "kiteflats", foes: [drake], go: "Pick up some sailcloth on the Kiteflats", text: "The grass is full of coloured cloth: old wings, tails, pieces of blue and red. You fill a bag. Then all the kites turn round at the same time and face the same way, and the grass lies down. Something long and white comes out of a cloud. It is hunting kites. It has seen your bag, and it thinks that it is a slow one.", won: "It breaks off and goes back up into its cloud. A small red kite follows you as far as the bridge. You have enough cloth for a sail, and for a scarf. Next, the lightning." },
      { type: "read", at: "thunder_orchard", title: "How to pick lightning", prop: "ui_read", go: "Pick a ripe bolt in Thunder Orchard",
        text: [`There is a board on the gate, a little burnt:

PICKING LIGHTNING
1. Put ON the rubber gloves.
2. Look FOR a bolt that hums. If it is quiet, it isn't ripe. If it SINGS, run away.
3. Turn it OFF: there is a small knot at the top. Pull it.
4. Pick it. Put it in the glass jar.
5. Do NOT turn it ON again before you are in the boat.

There are three bolts on the nearest tree. The first one is silent. The second one hums, like a cat. The third one sings a little song.`,
        `There is a board on the gate, a little burnt at one side.

“Before you go in, put on the gloves. Look for a bolt that hums. If it is silent, it needs another week. If it is singing, run away at once. Turn it off at the knot BEFORE you cut it. Then put it in the jar, close the lid, and do not turn it on again until you are tied to your seat.”

Under it somebody has written: “Sidney didn't.”

There are three bolts on the nearest tree. The first one is silent. The second one is humming quietly, like a cat by the fire. The third one is singing, and it sings well.`,
          `The gate has a noticeboard on it, singed along one edge.

“Before you go in, put on the gloves provided. Look out for one that hums: if it's silent it wants another week, and if it's singing, make off at once. Switch it off at the knot BEFORE you cut it down. Then pop it in the jar, screw down the lid, and on no account switch it back on until you've been strapped in.”

And underneath, in a different hand: “Sidney didn't.”

There are three on the nearest tree. The first isn't making a sound. The second's humming to itself, like a cat on a stove. The third is singing, rather well.`],
        question: "What do you do?",
        choices: [
          { text: "Put on the gloves, turn off the second one and pick it.", ok: true, result: "On with the gloves, off with the bolt, into the jar. It lies there and glows, like a fish that is dreaming. You close the lid with great care. Moll is waiting at the edge of the island, with the Stubborn Margery, and a very bright sail. The way goes past the Doldrum Shelf." },
          { text: "Pick the second one, and then turn it off.", ok: false, result: "BEFORE! Turn it off, THEN pick it! There is a flash, and for a few minutes you can hear colours. But the bolt is in the jar, and you still have eight fingers that work. Moll is waiting at the edge of the island, with the Stubborn Margery. The way goes past the Doldrum Shelf." },
          { text: "Pick the third one. It sounds happy.", ok: false, result: "“If it SINGS, run away.” It holds the last note very beautifully, and then you are in another tree. The second one falls into your jar by itself, from the shock. Moll is waiting at the edge of the island, with the Stubborn Margery. The way goes past the Doldrum Shelf." },
        ] },
      { type: "read", at: "doldrum_shelf", title: "Orders", prop: "ui_match", go: "Fly past the Doldrum Shelf",
        text: [`She flies! She shakes, she coughs, and she smells of soup, but she flies.

Then the wind stops. It just isn't there any more. The boat hangs in the air over the grey rock, and she begins to drop. You take out Moll's card:

“IF THE WIND DIES:
Don't SPEED UP. (She'll BREAK DOWN.)
Don't GO DOWN. (You won't GET UP again.)
SLOW DOWN, HOLD ON, and wait until the sail FILLS UP.”`,
        `She flies! She shakes and coughs, and there is a strong smell of soup, but she is in the air.

Then, over the grey rock, the wind stops completely. The sail hangs down, and your stomach falls too. You take out Moll's card.

“If the wind stops: do NOT speed up, or she will break down. Do NOT go down, or you will never get up again. Slow down, hold on, and wait until the sail fills with wind.”

Your hand is on the lever that controls the boat. Behind you the bolt is humming in its jar.`,
          `She flies! She rattles and coughs, and there's a strong smell of soup, but she's up.

And then, over the grey shelf, the wind goes out like a candle. It hasn't dropped; it simply isn't there. The sail hangs down. So, a moment later, does your stomach. You get out Moll's card.

“Should the wind give out: do NOT speed up, or she'll break down. Do NOT go down, or you'll never get up again. Slow down, hold on, and hang about until she fills up.”

Your hand's on the lever. Behind you Moll's bolt is humming in its jar.`],
        question: "What do you do?",
        choices: [
          { text: "Pull the lever back a little, and wait.", ok: true, result: "Slow down: less speed, the same height. You hold on. You wait. It is the longest minute of your life. Then the bright sail moves, like somebody waking up, and it fills, and the Stubborn Margery goes over the edge of the dead air with a noise that you can only call a laugh." },
          { text: "Go down to the rock and have a rest.", ok: false, result: "Slow DOWN isn't GO down! You touch the rock, and something grey and heavy sits on the sail. It costs you an hour, and all your strength, to push her off again. At the edge the sail fills at last, and the Stubborn Margery makes a noise that isn't a compliment." },
          { text: "Speed up, to get out quickly.", ok: false, result: "“She'll BREAK DOWN.” And she does. You hang there for an hour with a spanner between your teeth, while she tells you about her knees. Then she wakes up, the sail fills, and nobody ever talks about it again." },
        ] },
      { type: "choose", at: "slantwick", save: "load", go: "Get everybody out of Slantwick", npc: { name: "The people of Slantwick", sprite: "npc_villager" },
        text: [`You tie up to a chimney, because the harbour is now a wall. Forty-one people come along the roofs with children, cats and one very old harp.

They have also brought the winter food: sacks, barrels and four hundred jars of plum jam.

The boat can carry the people. Or half the people, with half the food. She creaks. She doesn't lie about these things.

“If we leave the food, we'll have nothing,” says the mayor, who is holding on to a gutter. “If we go twice…” Everybody looks at the edge of the island. A flower pot goes past, and over.

One strange thing. You notice the bell in the church. It doesn't lean the way that you'd expect. It is as if the village weren't falling on one side. It is as if somebody were pulling up the other.`,
        `You tie the boat to a chimney, because the village is now almost as steep as a wall. All forty-one people come to meet you over the roofs, with babies, cats and an enormous harp.

They have also brought their food for the winter: flour, barrels and four hundred jars of plum jam.

The boat can carry all the people. Or it can carry half of the people and half of the food. It creaks, and it is not the kind of boat that exaggerates.

“If we leave the food behind, we will have nothing to live on,” says the mayor, who is holding on to a roof with both arms. “But if you could come back for us…” Everybody looks at the edge of the island. A flowerpot rolls past them and falls off.

Something worries you: the church bell is not hanging in the right direction. It looks as if something is not pushing the village down, but pulling it at the other end.`,
          `You make fast to a chimney, the harbour having turned into a cliff. They come along the ridge of the roofs to meet you, all forty-one, with babies, and cats, and an enormous harp.

They've also brought what they'd put by for the winter: flour, barrels, and four hundred jars of plum jam.

She'll take all the people. Or she'll take half of them, with half the stores. There's a creak. On this sort of subject she doesn't exaggerate.

“If we leave it behind, we'll have nothing to live on,” says the mayor, who's got both arms round a gutter. “But if you had to come back…” They all turn and look at the edge. A flowerpot trundles past them, and over.

Something's bothering you, and it's the church bell. It isn't hanging the way it should. You'd say that the village wasn't sinking at that end at all. You'd say that something had hold of the other end, and was pulling.`],
        question: "What do you say?",
        choices: [
          { id: "drop", text: "“Everybody gets on. The food stays. Now!”", result: "Nobody argues. They leave the sacks and the barrels, and four hundred jars, and, after a small discussion, the harp. As you take off, it slides down the main street, all by itself, playing. Everybody is on the boat. An old woman has one jar under her coat. She gives it to you. “It's the last one,” she says. “Don't you dare put it away.”", gift: { shards: 5, items: ["potion"] } },
          { id: "twice", text: "“Children first. I'll come back for the rest.”", result: "You come back. Twenty people are sitting on the roof of the church, holding hands, and they have already loaded the jam. The island groans. You are the last to let go of the chimney. The Stubborn Margery flies home with one side lower than the other, and with a harp, and somebody is playing it, badly, all the way down.", gift: { shards: 6 } },
        ] },
    ],
    epilogueOn: "load",
    epilogue: { drop: "Forty-one people are drinking tea on Lastrope Quay. They have nothing but one another. The Stubborn Margery has announced that she isn't retired.", twice: "Forty-one people are eating bread and plum jam on Lastrope Quay. The harp is out of tune. The Stubborn Margery has announced that she isn't retired." },
    reward: { xp: 195, shards: 8, items: ["potion", "scroll"], piece: "harrow_belt", best: ["aegis"] },
  },

  m13_2: {
    code: "M13-2", bestAt: 6, title: "Handle with Dread", kind: "Delivery", minutes: 15,
    about: "Carry the most fragile thing in the sky across the least gentle place in it.",
    intro: [`Hunter,

Odalind Reeve lives alone on half an island. She measures the sky. She thinks that she can find out which island is going to fall next, but she needs one more instrument.

It is called the Weeping Glass. It is a weather glass, very old, and its glass is as thin as a soap bubble. When something is about to come down, it cries. If you shake it, it cracks. If it cracks three times, it is only an expensive way to carry water.

You will pick it up at Lastrope Quay and take it to Halfway Acre. Nobody on the quay must know what it is. If they hear that somebody can say which island is next, there will be a fight for the boats.

So walk slowly. Speak quietly. And if somebody asks what is in the box, change the subject.`,
      `Hunter,

A woman called Odalind Reeve lives alone on half an island and studies the sky. She believes that she can discover which island will fall next, if she has the right instrument.

It is called the Weeping Glass. It is a very old weather glass, and it is so thin that you can see your breath through it. When something is going to break, it cries. If somebody hits it, it cracks. After three cracks it is completely useless.

You must collect it at Lastrope Quay, the harbour, and take it to Halfway Acre. Nobody at the harbour must know what it is for. If people hear that somebody can tell which island is next, they will fight for the boats.

So walk carefully, speak quietly, and if somebody asks what is in the box, talk about the weather.`,
          `Hunter,

There's a woman called Odalind Reeve who lives by herself on half an island and takes measurements of the sky. She believes that she could work out which of them will be the next to come down, if only she had the instrument for it.

It's known as the Weeping Glass: a weather glass, centuries old, and blown so thin that you can see your breath through it. When something's about to give way, it weeps. If it's jolted, it cracks. Three cracks, and you've got a very costly jug.

You're to pick it up at Lastrope Quay, and set it down at Halfway Acre. And not a soul on the quay must find out what it's for. Once it gets about that somebody can tell which island's going next, they'll be fighting over the boats.

So go gently, keep your voice down, and if anybody wants to know what you've got in there, talk about the weather. There's plenty of it.`],
    steps: [
      { type: "read", at: "lastrope_quay", title: "The label on the box", prop: "ui_read", go: "Pick up the box on Lastrope Quay",
        text: [`The box is small, and it is full of feathers. There is a long label:

“DON'T PUT IT DOWN on stone. PUT IT DOWN on something soft.
Keep it the right way UP.
If it starts to cry, don't CHEER IT UP. It is working.
Keep it AWAY FROM bells, babies and brass bands.
If somebody asks, you are carrying EGGS.”

Behind you a porter comes with a trolley, whistling. “Shall I take that for you?” he says. “I'll just throw it on.”`,
        `It is a small box full of feathers, with a long label.

“Never put it on a hard surface. This side up. If it starts to cry, do not try to make it happy: it is doing its job. Keep it far from bells, babies and drums. If anybody asks, it is eggs.”

A porter, a man who carries luggage, is coming towards you with a cart. “I'll take that for you,” he says happily. “Just throw it on top.”`,
          `It's a small box, stuffed with feathers, and the label goes most of the way round it.

“Never set down on a hard surface. This way up. Should it begin to weep, do not attempt to cheer it up: it's doing its job. Keep well away from bells, infants and brass bands. If anybody enquires, it's eggs.”

A porter's bearing down on you with a trolley, whistling. “I'll take that off your hands,” he says cheerfully. “Just sling it on top.”`],
        question: "What do you say to the porter?",
        choices: [
          { text: "“No, thanks. I'll hold on to it. It's eggs.”", ok: true, result: "“Eggs!” says the porter. He looks at the box with respect, and at the sky with worry. “I'd take the quiet way, then,” he says. “Ask at the Upside Inn.” You walk off like somebody who is carrying a full cup." },
          { text: "“Yes, please. Pick it up!”", ok: false, result: "He picks it UP, and throws it ON. You catch it in the air, a hand's breadth above the trolley. From inside the feathers comes a tiny sound: tink. One crack. “Eggs?” says the porter. “Ask for the quiet way, at the Upside Inn.”" },
          { text: "“Careful! It's the Weeping Glass!”", ok: false, result: "Eleven people turn round. You say “EGGS!” very loudly, eleven times, and you run. From inside the feathers comes a tiny sound: tink. One crack. When you stop, you are in front of the Upside Inn." },
        ] },
      { type: "talk", at: "upside_inn", npc: BETTANY, go: "Ask for a quiet route at the Upside Inn",
        scene: "In an inn where everything is upside down. The player has a box with a secret and fragile instrument, and asks the curious innkeeper Bettany Crook for a quiet route to Halfway Acre, without telling her what is in the box.",
        open: ["The tables are on the ceiling, so people sit on the lamps. “Sit down!” says the innkeeper. “Or up! And what have we got in that lovely little BOX?”",
          "The tables are on the ceiling, so the customers are sitting on the lamps. “Sit down, if you can find the right side of a chair,” says the innkeeper. She is already looking at your box. “And what have we got in THERE?”",
          "The tables are on the ceiling, so the customers have made themselves comfortable on the lamps. “Take a seat, if you can work out which way it's facing,” says the innkeeper. Her eyes have already gone to the box. “And what have we got in THERE?”"],
        goals: [
          { id: "hide", text: "Don't say what is in the box", rule: "The player has avoided the question, said that it is eggs, or changed the subject." },
          { id: "route", text: "Ask for a quiet way to Halfway Acre", rule: "The player has asked about a calm or safe route to Halfway Acre." },
          { id: "corsairs", text: "Ask about the corsairs", rule: "The player has asked about the corsairs, their captain or what they want." },
        ],
        script: [
          { say: ["“You're holding it like a baby! Come on, what is it?”", "“You are holding it like a new baby. Come on, you can tell me. I can keep a secret.” The people at three tables stop talking to listen.",
          "“You're cradling it like a newborn. Go on, you can tell me. I'm as silent as the grave.” Three tables stop talking, in order to listen."], options: {
            easy: [
              { text: "“Oh, only eggs. What a lovely… ceiling!”", ok: true, why: "A short answer, and then a new subject. Very well done." },
              { text: "“Oh, only an eggs. What a lovely… ceiling!”", ok: false, why: "“Eggs” is plural, so no “an”: “only eggs”." },
              { text: "“I can't tell you! It's a secret!”", ok: false, why: "The grammar is perfect. Now three tables want to know what the secret is. Say “Only eggs.”" }],
            mid: [
              { text: "“Oh, it's only eggs. What a lovely… ceiling!”", ok: true, why: "“What a + adjective + noun!” is an exclamation." },
              { text: "“Oh, it's only eggs. What lovely… ceiling!”", ok: false, why: "With a singular noun we need “a”: “what a lovely ceiling”." },
              { text: "“Oh, they are only an egg. How a lovely… ceiling!”", ok: false, why: "The exclamation with a noun uses “what”, not “how”." }],
            full: [
              { text: "“Eggs. For an aunt. Now, that's what I call an unusual floor.”", ok: true, why: "“That's what I call…”: admiration, and a good way to change the subject." },
              { text: "“Eggs. For an aunt. Now, that's which I call an unusual floor.”", ok: false, why: "“That's WHAT I call…”" },
              { text: "“Eggs. For one aunt. Now, that's how I call an unusual floor.”", ok: false, why: "“For AN aunt”, and “that's WHAT I call…”" }] } },
          { say: ["“Isn't it? My husband hung the plans upside down.” She looks at the box again. “And where are you taking your… eggs?”", "“Isn't it? The man who built it said that he was holding the plans the right way up. We haven't spoken since then.” She looks at the box again. “And where are these eggs going?”",
          "“Isn't it just? He would have it that he'd got the plans the right way up. We haven't spoken since.” Her eyes slide back to the box. “And where might these eggs be off to?”"], options: {
            easy: [
              { text: "“To Halfway Acre. Is there a quiet way?”", ok: true, why: "“Is there…?”: simple and good." },
              { text: "“To Halfway Acre. There is a quiet way?”", ok: false, why: "In a question, “Is there…?”" },
              { text: "“To Halfway Acre. Has it a quiet way?”", ok: false, why: "“¿Hay…?” is “Is there…?”" }],
            mid: [
              { text: "“To Halfway Acre. Is there a quiet way?”", ok: true, why: "“Is there a…?” asks if something exists." },
              { text: "“To Halfway Acre. There is a quiet way?”", ok: false, why: "In a question “is” goes before “there”." },
              { text: "“To Halfway Acre. Is it a quiet way there is?”", ok: false, why: "To ask if something exists we say “is there”." }],
            full: [
              { text: "“Halfway Acre. I'd like to get there without being shaken about, if there's a way.”", ok: true, why: "“Without” + -ing, here passive: “being shaken about”." },
              { text: "“Halfway Acre. I'd like to get there without to be shaken about, if there's a way.”", ok: false, why: "After “without”, -ing: “without being shaken”." },
              { text: "“Halfway Acre. I'd like to arrive there without being shaked about, if there's a way.”", ok: false, why: "“Shake, shook, SHAKEN”." }] } },
          { say: ["“The short way shakes boats to pieces. The quiet way goes past the Corsairs' Raft, and then by Broodcliff. Quiet, yes. SAFE, I didn't say.”", "“Well, the short way goes past the Doldrum Shelf, where there is no wind, and it would shake your teeth out. The gentle way goes by the Corsairs' Raft and then past Broodcliff. But be careful: I said gentle. I didn't say safe.” Corsairs are pirates.",
          "“Well, the short way goes by the Doldrums, and that'd have the fillings out of your teeth. The smooth way's round by the Corsairs' Raft and on past Broodcliff. Mind you, I said smooth. I never said safe.”"], options: {
            easy: [
              { text: "“What are the corsairs like?”", ok: true, why: "“What are they like?”: asks how they are." },
              { text: "“How are the corsairs like?”", ok: false, why: "“WHAT are they like?”" },
              { text: "“What do the corsairs like?”", ok: false, why: "That asks about their tastes (gold, and jam). “What ARE they like?”" }],
            mid: [
              { text: "“What are the corsairs like?”", ok: true, why: "“What is someone like?” asks for a description." },
              { text: "“How are the corsairs like?”", ok: false, why: "With “like” we ask “what”, not “how”." },
              { text: "“What do the corsairs like to be?”", ok: false, why: "For a description: “what are they like?”" }],
            full: [
              { text: "“Can the corsairs be talked round?”", ok: true, why: "“Talk somebody round”: persuade them, little by little." },
              { text: "“Can the corsairs be talked around of it?”", ok: false, why: "“Talk somebody round.”" },
              { text: "“Can the corsairs to be talked round?”", ok: false, why: "After “can”, no “to”: “Can they be talked round?”" }] } },
        ],
        end: ["“Captain Sabeth Drabb always wants SOMETHING,” says Bettany Crook. “But if she gives you her word, she never goes back on it. That's more than I can say for most of my customers.” She puts her ear near the box. “Funny,” she says. “I thought that I heard your eggs crying.” You say goodbye very fast.",
          "“Captain Sabeth Drabb will want something from you, they always do,” says Bettany Crook. “But she has never broken her word, and I can't say that about table six.” She puts her ear to the box. “It's strange,” she says, “but I think that your eggs are crying.” You suddenly remember that you are late.",
          "“Captain Sabeth Drabb'll want something for it, they always do,” says Bettany Crook. “But I will say this, she's never once gone back on her word. I wish I could say as much for table six.” She brings her ear down to the lid. “It's a funny thing,” she says, “but I could've sworn those eggs of yours were having a little weep.” You find that you're late."],
        fail: "“Sorry, dear, the blood's all gone to my ears,” says Bettany Crook. “Turn it the other way up, and say it again.”" },
      { type: "choose", at: "corsairs_raft", save: "sabeth", go: "Get past the Corsairs' Raft", npc: SABETH,
        text: [`Five hooks come over the side of your boat, very softly. Somebody has told them about eggs.

Captain Sabeth Drabb is sitting on a barrel. She opens the box with one finger. Inside, the glass is crying, one small drop after another. She doesn't laugh.

“My mother had a drawing of this,” she says. “It knows what is going to fall.” She closes the box. “Two of my ships are tied to rocks up there. My sister's farm is up there. Nobody ever tells the corsairs anything.

“I'll take you past the nests, as gently as a feather. But I want to know the first reading, when you do.”

You promised that nobody would find out.`,
        `Five iron hooks catch the side of your boat very gently. Somebody has probably told the pirates about your “eggs”.

Captain Sabeth Drabb is sitting on a barrel. She opens the lid with one finger. Among the feathers, the glass is crying, one small drop after another. She doesn't make a joke.

“My mother had a picture of one of those,” she says. “It can tell what is going to fall.” She closes the lid. “I have two ships tied to those islands. My sister has a farm there. And nobody will ever think of warning us.

“I can take you past the harpy nests safely. But when that glass tells you something, I want to know it at the same moment.”

You were asked to keep it a secret.`,
          `Five grappling hooks come over the rail, so softly that you'd think they'd been warned. Somebody must have mentioned eggs.

Captain Sabeth Drabb is sitting on a barrel. She lifts the lid with a fingertip. In among the feathers the glass is weeping steadily, one small drop after another. She doesn't say anything clever.

“My mother had a picture of one of those,” she says. “It can tell what's going to come down.” The lid goes back on. “I've two ships moored up there. My sister's got a farm. And you'll have noticed that nobody ever thinks to let us know.

“I can see you past the nests as smooth as cream. But when that thing gives its first reading, I want to hear it, the same minute you do.”

You were asked to make sure that nobody found out.`],
        question: "What do you answer?",
        choices: [
          { id: "show", text: "“Agreed. When it speaks, you'll hear it.”", result: "She spits in her hand, and you shake it. After that, forty corsairs walk on their toes. One of them ties a cushion to the front of your boat. You notice that the anchor has been wrapped in somebody's jumper. “If you tell anybody,” says the captain, “I'll throw you over the side. Gently.”", gift: { shards: 5 } },
          { id: "keep", text: "“I can't. I gave my word to somebody else.”", result: "She looks at you for a long time. “That's annoying,” she says. “It is exactly what I would have said.” The hooks go back, one, two, three, four, five. Nobody helps you, and nobody stops you. “Watch out for the harpies,” she calls after you. “They don't care about anybody's word.”", gift: { items: ["aegis"] } },
        ] },
      { type: "fight", at: "broodcliff", foes: [harpy], go: "Cross Broodcliff without breaking the glass", text: "You put one foot in front of the other. There is a small stone under your boot, and it rolls. It rolls for a long time. Then somebody laughs, above you. She has blue feathers and a woman's face, and there is lightning in her hair. What she likes best is to push people off things. You put the box down on something soft, and you turn round.", won: "She flies off, screaming with rage, and the box is still where you left it: in a nest, between two eggs. For a moment you aren't quite sure which one is yours. You pick up the one that is crying." },
      { type: "read", at: "halfway_acre", title: "The first reading", npc: ODALIND, go: "Take the glass to Halfway Acre",
        text: [`Odalind Reeve takes out the glass with both hands. She hasn't spoken to anybody for a month, and she has forgotten how to begin.

“Look,” she says at last. She hangs it on a hook. “The needle points at the thing that pulls the islands. Everybody believes that it is the storm, down there. The storm pulls them down. So it will point DOWN.”

The needle trembles. It turns slowly to the left. It turns to the right. A drop falls from it.

Then it goes up. It points straight at the sky above your heads, and it stays there.

Odalind Reeve turns the glass over. The needle turns too. It still points up.`,
        `Odalind Reeve takes the glass out with both hands. She hasn't spoken to anybody for a month, so it takes her a moment to remember how.

“Here,” she says at last, and she hangs it on a hook. “The needle inside shows what is acting on the islands. Everybody at the harbour will tell you that it is the storm below us, which is pulling them down. So the needle should point down.”

The needle shakes. It moves a little to the left and a little to the right. A drop falls from the tip.

Then it turns round slowly until it is pointing straight up. Odalind Reeve frowns and turns the glass upside down. The needle moves again, and it still points up.`,
          `Odalind Reeve lifts out the glass in both hands. She hasn't spoken to anyone for a month, and it takes her a moment to remember how you start.

“There,” she says eventually, and she hangs it on its hook. “It points to whatever's acting on the islands. Now, the whole quay will tell you that it's the storm: something down there is dragging them under. In which case the needle goes down. It's really only a matter of how far.”

The needle quivers. It swings a little to the left, and a little to the right. One drop gathers at the tip of it, and falls.

And then it comes round, quite deliberately, until it's pointing straight up. Odalind Reeve frowns, takes the thing off its hook, and turns it upside down. Round goes the needle. It's still pointing up.`],
        question: "What does it mean?",
        choices: [
          { text: "The thing that is making them fall is above us.", ok: true, result: "“Above,” says Odalind Reeve. You both look at the clouds. Nobody ever goes up there. There is nothing up there, everybody knows that. “I'd like you not to talk about this on the quay,” she says. Then, after a time: “It isn't pulling them down. It is LETTING GO.” The glass cries quietly all night." },
          { text: "The glass has broken. It should point down.", ok: false, result: "She taps it. She turns it. She checks every screw. It works perfectly. “It ISN'T broken,” she says slowly. “It's we who are wrong. Whatever it is, it isn't down there with the storm. It's ABOVE us.” You both look at the clouds. “Please,” she says, “don't talk about this on the quay.”" },
          { text: "The islands are going to go up.", ok: false, result: "“I wish they were,” she says. You are standing on one that fell. No: the needle shows where the CAUSE is, and the cause is above you, behind the clouds, where nobody ever goes. “It isn't pulling them down,” she says slowly. “It is LETTING GO.” And then: “Please don't talk about this on the quay.”" },
        ] },
    ],
    epilogueOn: "sabeth",
    epilogue: { show: "That same night a corsair ship towed a farm, with eleven cows on it, to a safer place. Nobody on the quay can explain why corsairs would steal a cow so gently.", keep: "Odalind Reeve has hung the Weeping Glass in her window. She trusts you, and she isn't used to that. She has sent you a small one, for your pocket." },
    reward: { xp: 215, shards: 9, items: ["potion", "aegis"], piece: "harrow_pendant", best: ["scroll"] },
  },

  m13_3: {
    code: "M13-3", bestAt: 6, title: "Someone Is Giving Us Away", kind: "Intrigue", minutes: 16,
    about: "The corsairs always know where the mail ship will be. Somebody on board is telling them.",
    intro: [`Hunter,

The Second Opinion is the mail ship of Harrowgale. In two months the corsairs have attacked her four times.

It shouldn't be possible. She never takes the same way twice. The captain gets the route in a closed envelope, and she only opens it when the ship is already in the air. And yet, a few hours later, there they are, waiting, with their hooks out.

So somebody on board gives the route away. But how? You can't send a letter from the middle of the sky.

Captain Isaura Penhallow has three people on board: her navigator, her cook, and a passenger who writes everything down. She likes all of them. That makes it worse.

Look into it. And don't jump to conclusions: it's a long way down.`,
      `Hunter,

In Harrowgale the letters travel on a flying ship called the Second Opinion. In two months pirates have attacked her four times.

It should be impossible. She never takes the same route twice, and the captain only opens the orders after they have left. But a few hours later there is always a pirate ship waiting behind a cloud.

So somebody on the ship is telling them, although it is hard to imagine how you can send a message from the middle of the sky.

There are three possible people: the navigator, who plans the route; the cook; and a passenger who is always writing things down. The captain, Isaura Penhallow, likes all three of them.

Find out the truth for her. Don't decide too quickly. It is a long way to fall.`,
          `Hunter,

The mail in Harrowgale goes by a ship called the Second Opinion. In the space of two months she's been held up four times by corsairs.

By rights it can't be done. She never goes the same way twice. Her orders come in a sealed envelope that isn't opened until after she's taken off. Even so, within a few hours they come across somebody lying in wait behind a cloud, with the hooks out.

It follows that somebody on board is giving them away; though how you'd get word to anyone from the middle of the sky is another matter.

There are three people it could be: the navigator, the cook, and a passenger who's for ever writing things down. Captain Isaura Penhallow is fond of all three, which doesn't make it any easier.

Look into it for her. And I needn't tell you not to jump to conclusions. It's a long way down.`],
    steps: [
      { type: "read", at: "second_opinion", title: "The ship's log", npc: ISAURA, go: "Read the log on the Second Opinion",
        text: [`“FIRST attack, 3rd of May. On board: Arden (navigator), Dunnock (cook).
Mr Pomfret (passenger) GOT ON after this, on the 9th.
SECOND attack, 12th of May. All three on board.
THIRD attack, 30th of May. Arden was ill and STAYED BEHIND on land.
FOURTH attack, 14th of June. All three on board.”

“At night Lucas Arden ties himself to the mast,” says Captain Penhallow. “He says it's nothing. And Mr Pomfret writes down everything, even the soup. The cook? Hesper? She's an angel. She has been worried lately. She keeps running out of rice.”`,
        `“3rd May. First attack. On the ship: L. Arden, navigator; H. Dunnock, cook. 9th May. One passenger, Mr Pomfret, came on board. 12th May. Second attack. 30th May. Third attack. Mr Arden was ill on land and did not travel. 14th June. Fourth attack. Everybody on board.”

“I don't like saying this,” says Captain Penhallow, “but Lucas Arden ties himself to the mast at night, and he won't tell me why. And Mr Pomfret writes down everything, even the soup. No, it can't be Hesper, the cook. She is a saint. She has looked very tired recently, poor thing, and she is always running out of rice.”`,
          `“3rd May. First attack. Aboard: L. Arden, navigator; H. Dunnock, cook. 9th May. Took on one passenger, Mr Pomfret. 12th May. Second attack. 30th May. Third attack. Mr Arden laid up on shore with a fever, and did not sail. 14th June. Fourth attack. All hands aboard.”

“I don't like to say it,” says Captain Penhallow, who's going to, “but Lucas ties himself to the mast at night. When I ask him about it, he brushes it off. And that Mr Pomfret takes everything down, right down to the soup. No, it can't be Hesper. The woman's a saint. She's been looking rather worn out lately, poor soul. And she will keep running out of rice.”`],
        question: "Who was on board all four times?",
        choices: [
          { text: "Only Hesper Dunnock, the cook.", ok: true, result: "Pomfret hadn't got on yet for the first attack, and Arden had stayed behind for the third. It isn't a proof. It is only a list with one name left on it. The captain sits down on a coil of rope. “But HOW?” she says. It's a good question. The last attack was near the Doldrum Shelf." },
          { text: "Lucas Arden. He ties himself up.", ok: false, result: "It's odd, but for the third attack he was in bed on land. (He ties himself to the mast because he is afraid of heights. He'd rather die than tell you.) And Pomfret got on AFTER the first one. That leaves one person. “But HOW would she do it?” says the captain. The last attack was near the Doldrum Shelf." },
          { text: "Mr Pomfret. He writes everything down.", ok: false, result: "He got on AFTER the first attack. (He is writing a book about soup.) And Arden had stayed behind for the third. That leaves one person. “But HOW would she do it?” says the captain. The last attack was near the Doldrum Shelf." },
        ] },
      { type: "fight", at: "doldrum_shelf", foes: [beast], go: "Look for clues on the Doldrum Shelf", text: "The rock is flat, grey and empty. Then the lightning comes, and for half a second it isn't empty at all: there is something between you and the edge, as clear as glass, with a great many teeth. The light goes out. You can't see it any more. You can hear it, though. It is trying not to laugh.", won: "At the next flash there is nothing there but the rock. And, caught on a corner of it, something small and bright: a kite, no bigger than a hand, blue and yellow, very carefully mended. It has five knots in its tail. It smells of rice. On the Kiteflats they'll know where it comes from." },
      { type: "talk", at: "kiteflats", npc: PERRIN, go: "Show the kite to the herder on the Kiteflats",
        scene: "In a golden field, among wild kites that eat the wind. The player shows the kite herder Perrin Loft a small mended kite that smells of rice and has knots in its tail, and finds out how somebody could use it to send messages.",
        open: ["The herder doesn't look round. A kite is asleep on the herder's shoulder. “Shh,” says Perrin Loft. “She's just dropped off.” Then: “What have you got there?”",
          "The keeper of the kites doesn't turn round. A kite is sleeping on one shoulder. “Shh,” says Perrin Loft. “She has only just fallen asleep.” After a moment the keeper adds, still without looking: “That's a tame one that you've got there.”",
          "The herder doesn't turn round. There's a kite asleep on one shoulder. “Hush,” says Perrin Loft. “I've only just got her off.” There's a pause. “That's a tame one you've got there,” the herder adds, still without looking."],
        goals: [
          { id: "whose", text: "Ask about the little kite", rule: "The player has shown the kite or asked where it comes from or why it smells of rice." },
          { id: "how", text: "Ask where it would fly to", rule: "The player has asked where the kite would go, or what the knots mean." },
          { id: "who", text: "Ask who bought it", rule: "The player has asked who bought it or brought it up." },
        ],
        script: [
          { say: ["Perrin takes the kite in both hands, very gently. “Poor thing,” says the herder. “Look at the stitches. Somebody loves you.”", "Perrin takes the little kite in both hands and turns it over. “That is very good work,” the keeper says quietly. “Look at these stitches. Somebody loves this kite very much.”",
          "Perrin takes it in both hands, and turns it over. “Now that's neat work,” the herder says softly. “Look at those stitches. Somebody's very fond of you.”"], options: {
            easy: [
              { text: "“Why does it smell of rice?”", ok: true, why: "“Smell OF” something. And “why does it”." },
              { text: "“Why does it smell to rice?”", ok: false, why: "“Oler a” is “smell OF”." },
              { text: "“Why it smells of rice?”", ok: false, why: "The question needs “does”: “Why does it smell…?”" }],
            mid: [
              { text: "“Why does it smell of rice?”", ok: true, why: "“Smell of” + the thing that you can smell." },
              { text: "“Why does it smell to rice?”", ok: false, why: "We say “smell of”." },
              { text: "“Why it smells of rice?”", ok: false, why: "A question needs “does”." }],
            full: [
              { text: "“What do you make of the smell of rice?”", ok: true, why: "“What do you make of…?”: what do you think it means." },
              { text: "“What do you do of the smell of rice?”", ok: false, why: "“What do you MAKE of it?”" },
              { text: "“What do you make of the smell to rice?”", ok: false, why: "“The smell OF rice.”" }] } },
          { say: ["“Rice paste. That's what you feed them, if you bring them up by hand. And then they always go home. It doesn't matter where you let them go.”", "“That is rice paste. You feed the young ones with it by hand. A kite that grows up like that will always fly back to the place where somebody feeds it. You can let it go anywhere.”",
          "“That's rice paste. It's what you rear them on, by hand. And once you've brought one up like that, it'll always go back to where it's fed. You can let it go from anywhere you like.”"], options: {
            easy: [
              { text: "“So where would this one go, if I let it go?”", ok: true, why: "“If” + past, “would”: only imagining. And “let go”: stop holding." },
              { text: "“So where would this one go, if I would let it go?”", ok: false, why: "After “if”, the past: “if I let it go”." },
              { text: "“So where would go this one, if I let it go?”", ok: false, why: "The subject goes after “would”: “where would this one go”." }],
            mid: [
              { text: "“So where would this one go if I let it go?”", ok: true, why: "Second conditional: “would” + verb, “if” + past." },
              { text: "“So where would this one go if I will let it go?”", ok: false, why: "We don't use “will” after “if”." },
              { text: "“So where this one would go if I let it go?”", ok: false, why: "In a question “would” goes before the subject." }],
            full: [
              { text: "“So if you had two homes for it, you could send it back and forth?”", ok: true, why: "“Back and forth”: from one to the other and back again." },
              { text: "“So if you had two homes for it, you could send it forth and back?”", ok: false, why: "The order is fixed: “back and forth”." },
              { text: "“So if you'd have two homes for it, you could send it back and forth?”", ok: false, why: "After “if”, the past: “if you had two homes”." }] } },
          { say: ["The herder holds up a finger to feel the wind, and nods towards the east. “To the Raft. She's got two homes. And five knots: that's a message. Five for east, I'd say.”", "The keeper wets one finger, holds it up to feel the wind and points to the east. “To the Corsairs' Raft. That is one of her homes, so she must have come from the other one. And five knots together are not an accident. Somebody is sending a message.”",
          "The herder wets a finger, holds it up, and nods to the east. “The Raft. That's one of her homes, and she'll have come from the other. And those are never tangles, not five in a row. That's somebody saying something.”"], options: {
            easy: [
              { text: "“Do you remember who bought it?”", ok: true, why: "Inside another question: “who bought it”, without “did”." },
              { text: "“Do you remember who did buy it?”", ok: false, why: "“Who” is the subject, so no “did”: “who bought it”." },
              { text: "“Do you remember to who bought it?”", ok: false, why: "“Remember” something, without “to”: “Do you remember who bought it?”" }],
            mid: [
              { text: "“Do you remember who bought it?”", ok: true, why: "“Remember” + a question word." },
              { text: "“Do you remember who did buy it?”", ok: false, why: "When “who” is the subject we don't use “did”." },
              { text: "“Do you remind who bought it?”", ok: false, why: "“Remind” is to make somebody remember. Here it is “remember”." }],
            full: [
              { text: "“You wouldn't happen to recall who you sold her to?”", ok: true, why: "“Happen to”: by chance. And the preposition goes at the end: “sold her to”." },
              { text: "“You wouldn't happen to recall to who you sold her?”", ok: false, why: "“Who you sold her to”, or, very formal, “to WHOM you sold her”." },
              { text: "“You wouldn't happen to remind who you sold her to?”", ok: false, why: "You “remember” or “recall” by yourself. Another person “reminds” you." }] } },
        ],
        end: ["“A woman from the mail ship,” says Perrin Loft. “Two of them, in spring. Flour on her sleeves. She cried a bit when she paid. I didn't ask.” The herder gives the little kite one grain of rice, and it holds on to the finger. “It isn't the kite's fault,” the herder says. “She only does what she's been brought up to do.” Then: “Look at the bills in the Upside Inn. People don't cry about kites.”",
          "“A woman from the mail ship,” says Perrin Loft. “She bought two of them in the spring. She had flour all over her arms. She was almost crying, so I didn't like to ask her name.” The little kite takes a grain of rice. “Don't be angry with this one,” says the keeper. “She only does what she was taught.” Then, as you are leaving: “You should look at the board in the Upside Inn, where people write their debts. Nobody cries like that because of a kite.”",
          "“Woman off the mail ship,” says Perrin Loft. “She took a pair of them, back in the spring. Flour up to the elbows. She was close to tears, so I didn't like to ask.” The little kite takes a grain of rice, and wraps its tail round the herder's finger. “I'd not blame this one,” says the herder. “She only does what she was brought up to.” And, as you turn to go: “I'd have a look at the slate in the Upside Inn, if I were you. Nobody cries like that over a kite.”"],
        fail: "The kite on the herder's shoulder opens one eye. “You've woken her up,” says Perrin Loft sadly. “Try it again. Softer. And put the words in a row.”" },
      { type: "read", at: "upside_inn", title: "The unpaid bills", prop: "ui_read", go: "Check the bills at the Upside Inn",
        text: [`Bettany Crook keeps the bills on the ceiling, which here is the floor.

“WILF DUNNOCK: lost at cards to the corsairs. 300 shards. He can't PAY THEM BACK, so they've TAKEN HIM AWAY until he does.
May: 40 PAID OFF by H.D.
May: 40 PAID OFF by H.D.
June: 40…”

“Wilf's a silly boy,” says Bettany Crook. “Her little brother. She BROUGHT HIM UP by herself, you know. She doesn't earn forty a MONTH.”

After each payment there is a date. You compare them with the ship's log. The 3rd of May. The 12th. The 30th…`,
        `The board at the Upside Inn shows the money that people owe.

“W. Dunnock. Lost 300 to the pirates at cards. He could not pay, so they are keeping him until he does. May: H.D. paid 40. May: H.D. paid 40. May: 40 again. June:”

“He's a silly boy, that Wilf,” says Bettany Crook. “He is her little brother. She brought him up, you know, there were only the two of them. And what I don't understand is this: a cook can't earn forty shards in three months.”

There is a date next to every payment. You compare them with the dates in the ship's log: the 3rd, the 12th, the 30th.`,
          `The slate at the Upside Inn hangs from the floor, or possibly the ceiling.

“W. Dunnock. Lost to the corsairs at cards: 300. Unable to pay up, so they're hanging on to him till he does. May: 40 paid off by H.D. May: 40 paid off by H.D. May: 40 ditto. June:”

“He's a daft lad, that Wilf,” says Bettany Crook. “Her kid brother. She brought him up, you know, there was only the two of them. And I'll tell you what puzzles me. She can't be earning forty in a quarter.”

There's a date after every payment. You've got the ship's log in your other hand, and you run your finger down them both. The 3rd. The 12th. The 30th.`],
        question: "Why is she doing it?",
        choices: [
          { text: "To pay off her brother's debt. The corsairs are holding him.", ok: true, result: "Forty shards for every route. She sends a kite, the corsairs find the ship, and Wilf's bill goes down. She isn't greedy. She is only terrified, and very good at sewing. You stand there with the slate in your hand, and you wish that it had been Mr Pomfret. You go back to the ship." },
          { text: "Because she wants to buy more rice.", ok: false, result: "The rice is for the KITES. Read the slate again: “They've TAKEN HIM AWAY until he pays.” Forty shards for every route, and the corsairs still have her brother. She isn't greedy, she is terrified. You go back to the ship, and you wish that it had been Mr Pomfret." },
          { text: "Because she hates the captain.", ok: false, result: "She knits her socks. Read the slate again: “They've TAKEN HIM AWAY until he pays.” Forty shards for every route, and the corsairs still have her brother. She isn't angry, she is terrified. You go back to the ship, and you wish that it had been Mr Pomfret." },
        ] },
      { type: "choose", at: "second_opinion", save: "wilf", go: "Speak to the cook on the Second Opinion", npc: { name: "Hesper Dunnock, cook", sprite: "npc_hesper" },
        text: [`You put the little kite on the kitchen table. Hesper Dunnock puts down her spoon.

“They never hurt anybody,” she says. “I made them promise. They only took ROPE. Every time! Gold, letters, they didn't touch them. Only ship's cable, all of it. They said that they needed it to tie things down.” She wipes her eyes, and now there is flour on her face. “He's nineteen. I brought him up. I couldn't just let him down.”

Captain Penhallow is standing in the door. She has heard everything. She looks a hundred years old.

“The law says that I hand her over,” she says to you. “Is there any other way?”

There are still four knots' worth of string in the kite's tail.`,
        `You put the little kite on the kitchen table, among the onions. Hesper Dunnock puts down her spoon.

“Nobody was ever hurt,” she says. “I made them promise. And they only took rope. Four times, and they never touched the gold or the letters. Only the thick ropes, every one that we had. They said that they needed to tie something down.” She dries her eyes and leaves flour on her face. “He is only nineteen. I brought him up. How could I leave him there?”

Captain Penhallow is standing at the door, and she has clearly heard everything. She suddenly looks ten years older.

“The law says that I must give her to the guards,” she says to you. “If you can think of another way, please tell me.”

You look at the kite. There is still plenty of string on its tail.`,
          `You set the little kite down on the kitchen table, among the onions. Hesper Dunnock lays aside her spoon.

“Nobody was ever hurt,” she says. “I made them swear. And it was only rope they were after. Four times, and they never laid a finger on the gold, or the post. It was cable, every inch we had. They said that they'd things to tie down.” She wipes her eyes and leaves flour all over her face. “He's nineteen. It was me that brought him up. How could I let him down?”

Captain Penhallow's in the doorway. It's plain that she has been for some time. She's aged ten years.

“By law I've got to hand her over,” she says to you. “If you can think of a way round it, I'd be glad to know what it is.”

You find that you're looking at the kite. There's still plenty of string on that tail.`],
        question: "What do you do?",
        choices: [
          { id: "law", text: "“You'll have to hand her over. It has gone on too long.”", result: "She takes off her apron and folds it up. On the quay she walks between two guards, and she stops once, to tell Lucas Arden that the bread will be ready at four. The mail arrives safely after that. Somebody else makes the soup. Mr Pomfret writes it down in his book, in one word.", gift: { shards: 8 } },
          { id: "decoy", text: "“Tie five more knots. We'll be waiting for THEM.”", result: "The kite flies off. That night the corsairs come round the cloud, with their hooks out, and they find forty sailors having a picnic on somebody else's raft. There isn't any fighting. Wilf Dunnock is given back in exchange for a pie. “I owe you one,” he tells you. He is all ears and elbows. “I'm good with ropes,” he says. “If you ever need anything REALLY big tied down.”", gift: { shards: 5 } },
        ] },
    ],
    epilogueOn: "wilf",
    epilogue: { law: "The mail comes on time in Harrowgale. A small blue and yellow kite flies round the prison tower every evening, and somebody puts a hand out of the window.", decoy: "Nobody has attacked the Second Opinion since then. There is an extra person in the kitchen. He has already burnt the soup, and Mr Pomfret has given it a whole chapter." },
    reward: { xp: 235, shards: 10, items: ["scroll", "amulet"], piece: "harrow_bracers", best: ["potion"] },
  },

  m13_4: {
    code: "M13-4", bestAt: 7, title: "What Goes Up", kind: "Above the clouds", minutes: 16, after: ["m13_1", "m13_2", "m13_3"],
    about: "The islands go on falling. Go up where nobody goes, and find out what is letting go of them.",
    intro: [`Hunter,

Last night Slantwick dropped ten metres. It is empty, thank goodness. But if the islands fall in the order that people think, the next one is Lastrope Quay, and nine hundred people live there.

Everybody has a theory. It is the storm. It is the corsairs. It is because of the harp.

Odalind Reeve thinks that the answer is ABOVE. Nobody has ever been above the clouds. There has never been a reason to go.

Look at Slantwick before it comes down. Look at the piece of island that fell in April. Then find a way to get up there. And find out one more thing for me, because nobody has ever asked it: if the islands are falling now, what was holding them up before?`,
      `Hunter,

Last night Slantwick fell another thirty feet. Luckily there was nobody there. But if people are right about the order, the next island is the harbour, Lastrope Quay, and nine hundred people live on it.

Everybody has an explanation. Some say that it is the storm, others that it is the pirates, and others that it is because of a harp.

Odalind Reeve thinks that we should look up. I don't think that anybody has ever been above the clouds. Nobody has ever needed to go.

First search Slantwick while it is still there. Then look at the island that fell in April. After that you will have to find a way to get up there. And here is a question that nobody seems to have asked: if the islands have started to fall, what was holding them up before?`,
          `Hunter,

Slantwick came down another thirty feet in the night. There was nobody on it, thank heaven. But if they're going in the order that people suppose, the next will be Lastrope Quay, and there are nine hundred souls on that.

They all have their theories. It's the storm; it's the corsairs; it's on account of a harp.

Odalind Reeve is of the opinion that we ought to be looking up. I don't believe that anybody's ever been above the cloud. There'd never seemed to be any call for it.

Go over Slantwick while it's still there to be gone over. Then have a look at what came down in April. After that you'll have to find some way of getting up there. And there's a question which I'd like you to keep in mind, as I can't find that anybody has ever thought to ask it. If they've started to fall, then what was holding them up?`],
    steps: [
      { type: "read", at: "slantwick", title: "The high side", prop: "ui_match", go: "Look for the cause in Slantwick",
        text: [`The village is empty. It leans so much that you walk with one foot on the street and the other on a wall.

You go UP, to the high side. Everybody else always looked at the low side, where the plates went over.

At the very top, behind the church, there is something in the grass. It is a chain. It is as thin as your finger, and almost invisible, and it goes straight UP into the clouds. It is so tight that it hums.

On the low side you find the place where there was another one. The ring is still there. The chain isn't.`,
        `There is nobody left. The village leans so much that you walk with one foot on the street and the other on the wall of the baker's shop.

You decide to climb to the high side. For weeks people have been standing at the low side, watching their plates fall off. Nobody has looked at the top.

Behind the church there is something in the grass. It is a chain, as thin as your finger and very hard to see. It goes straight up into the clouds, and it is so tight that it makes a singing noise.

You slide back down to the low side. There is an iron ring in the rock there too, but nothing is tied to it.`,
          `There's nobody left. The place is at such an angle by now that you get along with one foot on the cobbles and the other on the front of the baker's.

It occurs to you to climb. All these weeks people have been standing at the bottom end, watching the crockery go over. You doubt if anyone's been to look at the top.

Behind the church there's something in the grass. It's a chain. It's no thicker than your finger, and you can hardly see it, even when you've got hold of it; it runs straight up into the cloud, and it's stretched so tight that it sings.

You slither all the way back down to the low side. There's an iron ring there too, set into the rock. There's nothing on it.`],
        question: "Why does Slantwick lean?",
        choices: [
          { text: "It hangs from chains, and one of them has gone.", ok: true, result: "The islands have never floated. They HANG, like lamps from a ceiling. You sit down for a moment on somebody's doorstep. Nobody has ever noticed, because nobody ever looked up. But what are they hanging FROM? You need the other end of a chain. At Halfway Acre an entire side came down." },
          { text: "There are too many houses on one side.", ok: false, result: "Look at the high side: there is a CHAIN, and it goes up into the clouds! And on the low side there is a ring without one. The islands don't float. They HANG, like lamps from a ceiling. But what are they hanging FROM? You need the other end of a chain. At Halfway Acre an entire side came down." },
          { text: "Somebody is pulling it up, to steal it.", ok: false, result: "You'd need a big pocket. No: there is a chain on the high side, and on the low side only an empty ring. The islands don't float. They HANG, like lamps from a ceiling, and one of the chains has gone. But what are they hanging FROM? You need the other end of a chain. At Halfway Acre an entire side came down." },
        ] },
      { type: "read", at: "halfway_acre", flag: "scale", title: "The other end", npc: ODALIND, go: "Look for the end of a chain at Halfway Acre",
        text: [`Odalind Reeve has found it before you: a very long chain, lying in the grass in circles.

“It hasn't been CUT,” she says. “Look at the last link. Those are TEETH.”

And on the end of the chain there is something else. It is purple, and as big as a door, and it shines. You both look at it for a while.

“It's a scale,” says Odalind Reeve. “It must have COME OFF with the chain.”

On the outside it is so hard that your knife slides off. You TURN IT OVER. Inside, round the hole where the chain went in, it is soft, and it is still warm. The other scales can't close over a chain.`,
        `Odalind Reeve has arrived before you. She has put a very long chain out on the grass.

“Nobody cut this,” she says. “Do you see the last piece? Those are the marks of teeth.”

Something is stuck to the end. It is purple and shiny, and as big as the door of a barn. For a while you are both silent.

“That is a scale,” says Odalind Reeve, very calmly. A scale is one of the hard plates on the skin of a dragon or a fish. “It must have come off when he, or it… when that happened.”

Your knife cannot even scratch the outside. You turn it over together. Around the hole where the chain went in, it is very soft, and it is still a little warm. A scale cannot close when there is a chain in the way.`,
          `Odalind Reeve has got there before you. She's laid it all out across the grass, coil upon coil of it, an extraordinary length of chain.

“This wasn't cut,” she says. “You see the last link? Those are toothmarks.”

There's something attached to the end. It's violet, it's got a sheen on it like oil, and it's roughly the size of a barn door. For a time neither of you says anything.

“That's a scale,” says Odalind Reeve, in a perfectly level voice. “It must have come away when he, when it. When that happened.”

Your knife skids straight off the outside of it. You turn it over between you. Around the hole where the chain went in, it's as soft as a glove, and there's still some warmth in it. A scale can't close, you suppose, with a chain in the way.`],
        question: "Where is the creature easy to hurt?",
        choices: [
          { text: "Where the chains go in.", ok: true, result: "There the skin is open, and it has been open for hundreds of years. It must hurt all the time. You aren't sure that you wanted to think of that. “He's holding us up,” says Odalind Reeve very quietly. “All of us. Since the beginning.” She looks at the toothmarks. “And he's had enough.”" },
          { text: "On the scales: they come off.", ok: false, result: "Only this one came off, because of the CHAIN. You try the outside with your knife again, and you break the knife, and a piece flies past Odalind Reeve's ear. By then it's getting dark. You can come back and look at it again. “He's holding us up,” she says very quietly. “All of us. And he's had enough.”" },
          { text: "Nowhere. We should run.", ok: false, result: "“Where to?” says Odalind Reeve. It is a good point: everything that you could run on is hanging from him. By the time you have thought it through, it's too dark to look at the scale. You can come back. “He's holding us up,” she says very quietly. “All of us. And he's had enough.”" },
        ] },
      { type: "fight", at: "thunder_orchard", foes: [raiju], go: "Get a big enough bolt in Thunder Orchard", text: "To get through the clouds you need the biggest bolt on the tallest tree. It is as long as you are. It is humming. You put on the gloves and reach up, and the bolt opens one eye. It has six legs, and it is blue and white, and it was asleep. It doesn't like to be picked.", won: "It rolls over on its back, puts its feet in the air and gives off sparks, and you scratch its stomach with a rubber glove. It'll take you up, it seems, if you hold on. But before you leave, there is something on that burnt old board that you didn't read last time." },
      { type: "read", at: "thunder_orchard", flag: "storm", title: "The pickers' rule", prop: "ui_read", go: "Read the rest of the board",
        text: [`At the bottom of the board, in small letters, there is one more rule:

“WHEN THE BIG ONE COMES, you will know: YOUR HAIR STANDS UP.
You have three seconds.
ONE: LET GO OF anything made of metal. Swords too. SWORDS TOO, SIDNEY.
TWO: GET DOWN. Don't LIE down. Sit on your heels, and make yourself small.
THREE: WAIT until you hear the bang. Then GET UP.
Do NOT hold on to the ladder.”`,
        `There is one more rule at the bottom of the board, where the heat has damaged the paint.

“You will know that a big bolt is coming when your hair stands up. Then you have three seconds. Drop anything made of metal, and yes, Sidney, that means swords too. Get down, but don't lie down: sit on your heels and make yourself small. Wait until you hear the bang, and only then stand up. Never hold the ladder.”`,
          `There's one further paragraph, right at the foot of the board, where the paint's come up in blisters.

“You'll know when it's going to be a big one, because your hair will stand on end. That gives you a count of three. Let go of anything metal, and yes, Sidney, that does include swords. Get down, but don't lie down: squat on your heels, and make yourself as small as you can. Then hang on till you've heard it go off, and not before, and get up. Whatever you do, do not hold on to the ladder.”`],
        question: "Your hair stands up. What do you do?",
        choices: [
          { text: "Let go of the sword, get down, and wait for the bang.", ok: true, result: "You practise it. One, two, three. The trees shake with laughter, and all their leaves ring. Then you climb onto the back of a very excited animal made of lightning, and you say what Moll told you to say when you wanted to go up. You say “UP!”" },
          { text: "Hold on to the sword and lie down.", ok: false, result: "Let GO of the sword! And DON'T lie down! The trees show you why, with quite a small one. When you've stopped smoking, the board is out of focus. You can come back and read it again. You climb onto the back of a very excited animal made of lightning, and you say “UP!”" },
          { text: "Go up the ladder, to look.", ok: false, result: "You aren't Sidney. But for a moment you know how Sidney felt. When you've stopped smoking, the board is out of focus. You can come back and read it again. You climb onto the back of a very excited animal made of lightning, and you say “UP!”" },
        ] },
      { type: "choose", at: "topmost_ledge", go: "Look over the Topmost Ledge", title: "Above the clouds", prop: "shrine",
        text: [`Grey. Grey. Grey. Then black, and stars, and a cold that makes your teeth ring.

You are above the clouds. There is one rock up here, the highest of all. You put your hands on the edge, and you look over.

At first you think that it's a wall. Then the wall breathes in.

The chains are here. Hundreds of them, thin as hair, come up through the clouds from every side. They all go to the same place. They go into his back.

He is as long as a town. He has his eyes shut. He is talking to himself, in a deep, tired, happy voice, and with each word he bites a little: “Up,” he says. “Up. Up. Just one more. Up.”

A link breaks. Far, far below, a bell begins to ring.`,
        `Grey clouds, and more grey. Suddenly it is black, there are stars, and it is so cold that your teeth hurt.

You are above the clouds. There is one rock up here, higher than everything, and you pull yourself up to look over the top.

You think that you see a wall. Then the wall breathes.

This is where all the chains go. They come up through the clouds on every side, hundreds of them, as thin as hair, and they all go to the same place: his back.

He is a dragon as long as a town. His eyes are closed, and he is talking to himself happily, in a very deep voice. With every word he bites a chain. “Up,” he says. “Up. Up. Just one more. Up.”

A chain breaks. Far, far below, a bell starts to ring.`,
          `Grey, and grey, and more grey. And then, all at once, black, and stars, and a cold that makes your teeth ache.

You've come out on top of the clouds. There's a single rock up here, higher than anything, and you get your fingers over the edge of it and pull yourself up to look.

You take it for a wall. The wall breathes in.

This is where the chains go. They come up out of the cloud on every side, hundreds of them, as fine as hair, and they're all making for the same place, and it's his back.

He'd reach from one end of a town to the other. His eyes are shut, and he's murmuring to himself, contentedly, in a voice like a cellar. He takes a small bite with every word. “Up,” he's saying. “Up. Up. Just the one more. Up.”

A link parts. A very long way beneath you a bell starts to ring.`],
        question: "You have found what holds up the sky. What now?",
        choices: [
          { text: "Back off, very slowly.", result: "You let yourself down from the edge, one hand and then the other. Behind you the voice stops. “Is somebody THERE?” it says, and it doesn't sound angry. It sounds like somebody who hasn't had a visitor for three hundred years. You don't answer. Get ready, and come back when you feel strong enough." },
          { text: "“Excuse me. You're letting them down.”", result: "One eye opens. It is as big as a mill wheel. “Yes,” says Old Everaloft. “That's the general idea.” He looks at you with interest, for about as long as you'd look at a crumb. “They weigh me down, you see,” he says. “You don't weigh much. Run along.” Get ready, and come back when you feel strong enough." },
        ] },
    ],
    reward: { xp: 315, shards: 16, items: ["potion", "aegis"], piece: "harrow_mantle", best: ["amulet"] },
  },

  // Solo toca cuando la última misión ha dejado algo pendiente en la cornisa más alta.
  m13_5: {
    code: "M13-X", hunt: true, title: "Must Come Down", kind: "Boss hunt", minutes: 15, after: ["m13_4"], bestAt: 9,
    about: "Go back to the Topmost Ledge and stop the islands from falling.",
    intro: [`Hunter,

You have been above the clouds, and you know what is holding up Harrowgale. You also know that he is giving up.

There is nothing to find out this time. Go from the quay to the Topmost Ledge, and go in when you are ready.

If something was missing the last time, you can still look for it on the way. When you arrive, you will see a list of what helps you and what you don't have.

Take potions. Good luck, and hold on tight.`,
      `Hunter,

You have been above the clouds, so now you know what has been holding Harrowgale in the sky. You also know that he wants to stop doing it.

There is nothing else to discover. Walk from the harbour to the Topmost Ledge, the highest rock, and go in when you feel ready.

If there was something that you didn't manage to do last time, you can still do it on the way. When you arrive, you will see a list of the things that will help you and the things that you don't have.

Take some potions with you. Good luck, and whatever happens, hold on!`,
          `Hunter,

You've been up above the cloud, so you know what it is that's been keeping Harrowgale where it is. You also know that he's thinking of giving it up.

There's nothing left to find out. Make your way from the quay to the Topmost Ledge, and go in when you feel ready.

If there was anything you had to do without last time, it's still out there and worth a detour. When you arrive you'll see a list of what you have on your side and what you're missing.

Take potions. Good luck, and whatever happens, hang on.`],
    steps: [{ type: "lair", at: "topmost_ledge", go: "Go to the Topmost Ledge and stop the islands from falling" }],
    reward: { xp: 280, shards: 15, items: ["potion", "amulet"] },
  },
};

// Sucesos de los puntos del cielo. Acertar da el premio; fallar cuesta algo de vida.
export const HARROW_EVENTS = [
  { title: "The gangway", npc: "npc_villager", prize: { shards: 3 },
    text: ["A sailor is shouting orders at a man on a plank. “GET ON!” he shouts. The man gets off. “No! ON!” The man falls into a net. He looks at you for help.",
      "A sailor is shouting at a man who is standing on the plank that goes to the boat. “Get ON!” he shouts. The man steps off. “ON, I said!” The man thinks about it and jumps into a net. He looks at you and asks for help with his eyes.",
          "A sailor's bawling orders at a man on a gangplank. “Get ON!” he bellows. The man gets off. “ON, I said!” The man considers this, and drops into a net. From there he gives you a look of appeal."],
    question: "What do you tell him?",
    choices: [{ text: "“Get on: go onto the boat. Get off: leave it.”", ok: true, result: "He gets on. Then he gets off, to thank you, and gives you three shards, and gets on again. He is enjoying it now." },
      { text: "“Get on and get off are the same.”", ok: false, result: "He gets both. The plank turns over, and it finds your head." },
      { text: "“Get lost.”", ok: false, result: "It's a real phrasal verb. He uses the plank to say what he thinks of it." }] },
  { title: "A lost kite", prop: "ui_match", prize: { items: ["potion"] },
    text: ["A small green kite has got tangled up in a railing. It pulls. The more it pulls, the tighter it gets. On its tail there is a potion with a ribbon.",
      "A small green kite is caught in a fence. The more it pulls, the more it is stuck. There is a potion tied to its tail.",
          "A small green kite has got itself tangled up in some railings, and the harder it tugs, the tighter it's caught. There's a potion tied to its tail with a bow."],
    question: "What do you do?",
    choices: [{ text: "Hold it, calm it down, and undo the knot.", ok: true, result: "It stops pulling and it looks at your hands. When it is free, it flies round your head three times, and it leaves you the potion. It wasn't its potion, anyway." },
      { text: "Cut off its tail.", ok: false, result: "It has friends. You hadn't seen them. They had seen you." },
      { text: "Pull harder.", ok: false, result: "The railing comes off. It belonged to a bridge. You were on it." }] },
  { title: "The last seat", npc: "npc_bettany", prize: { items: ["scroll"] },
    text: ["Two passengers want the last seat. “I've put my hat down on it!” says one. “I've sat down on your hat!” says the other.",
      "Two passengers are arguing about the last seat on the boat. “I put my hat on it first!” says one. “And I sat on your hat!” says the other. This seems to be true.",
          "Two passengers are quarrelling over the last seat on the ferry. “I'd put my hat down on it!” says one. “And I'd sat down on your hat!” says the other. This appears to be true."],
    question: "What do you suggest?",
    choices: [{ text: "“Take it in turns. And one of you, take off the hat.”", ok: true, result: "They think it over. In the end they both give up the seat, to an old lady, who was going to hit them with a scroll. She gives it to you instead." },
      { text: "“Give up, both of you!”", ok: false, result: "They never give up. They give in, a little, and then they both sit down. On you." },
      { text: "Sit down on it yourself.", ok: false, result: "It takes both of them to get you off it. They become friends while they do it." }] },
  { title: "The flying cloak", prop: "gold", prize: { shards: 3 },
    text: ["In a box there are two flying cloaks. One label says: “BROKEN DOWN AND THROWN AWAY.” The other says: “WORN OUT, BUT PATCHED UP.” You have to jump to a rock just below.",
      "There are two flying cloaks in the box. They let you fall slowly. One label says “Thrown out: do not use.” The other says “Worn out, but patched up.” The next rock is not very far below, but it is farther than you would like.",
          "There are two flying cloaks in the locker. “Thrown out: do not use,” says the label on one. “Worn out, but patched up,” says the other. It's not a long drop to the next rock, but it's longer than you'd like."],
    question: "Which one do you put on?",
    choices: [{ text: "The one that has been patched up.", ok: true, result: "It opens with a cough, like an old tent, and it lets you down as gently as a grandmother. There are three shards in the pocket, and a boiled sweet." },
      { text: "The one that has been thrown away.", ok: false, result: "It was thrown away for a reason. You find it out about halfway." },
      { text: "Neither. It isn't far.", ok: false, result: "It's further than it looks. Everything here is." }] },
];
