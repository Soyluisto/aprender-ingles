// Zona 18: The Vacant City of Ombrel Vack (sin DOM). El formato está explicado en world-data.js.
// Un texto puede ser una frase o dos versiones: [fácil (A1-B1), completa (B2-C2)]. Las opciones escritas de las charlas también: { easy, full }.

const POSSET = {
  name: "Posset, the tea cart", sprite: "npc_posset",
  persona: "A tea cart, a golem on wheels made of brass, with a terrible temper. For sixty years it has served tea in an arcade where nobody comes. The law wants to call it an object. A living thing is one which grows, which wants something nobody told it to want, and which can refuse. Posset has added a second kettle and a bell to itself. It writes letters to a little girl who lived at number nine, Dustsheet Crescent, and took three sugars, but it never sent them. It is ashamed to say so: it only says “there was somebody who took three sugars”. It answers exactly what it is asked, rudely.",
};
const CRANK = {
  name: "Ohmsby Crank, wheelkeeper", sprite: "npc_crank",
  persona: "The golem who looks after the great wheel under the city, which lights the lamps. Slow, exact, honest. He'd love to start it, but he can only obey an order that is perfectly clear: which wheel, when, and who will be responsible. If an order isn't clear, he explains patiently what could go wrong: the other wheel down there is his wife, who is sensitive. The last order he got said: “Stop the great wheel, which is not essential.” He has wondered for nine years whether the comma was a mistake. He answers exactly what he is asked.",
};
const FARTHING = {
  name: "Grudge Farthing, tax collector", sprite: "npc_farthing",
  persona: "A tax collector, a golem made of iron, with arms three metres long. He is secretly The Erratum: at night he corrects the plates of the law, removing commas, so that fewer golems are taken away. He always uses the formula “the party from whom” and can't stop. He is terrified of being found out. If the player recognises the formula, or noticed how high the corrections are, he gives up and tells them why: he once had to take away a street sweeper because of a comma, and the sweeper thanked him for the receipt. He answers exactly what he is asked.",
};
const DOT = { name: "Dot Ferrule, enameller", sprite: "npc_dot" };
const LULL = { name: "Doctor Sprocket Lull", sprite: "npc_lull" };
const STAMP = { name: "Vellum Stamp, registrar", sprite: "npc_stamp" };

// ---------------------------------------------------------------- semijefes y boss
export const COMPACTOR = { name: "Auntie Compactor", sprite: "boss_compactor", trait: "tough" };
export const DEMAND = { name: "The Final Demand", sprite: "boss_demand", trait: "armoured" };
const RESIDUUM = {
  name: "Mistress Residuum, Keeper of the Unclaimed", sprite: "boss_residuum", hp: 625, atk: 38,
  phases: [{ at: 1, shell: 0.55 }, { at: 0.67, flood: 0.08, text: "“ONE VISITOR, WHO IS LOST,” she writes, and she ties the label to your wrist. It's only paper. It weighs as much as a door. One of the little cells in her chest swings open, and you're being pulled towards it.", dry: "“ONE VISITOR, WHO IS LOST,” she writes. You take the pen and cross out the comma, and then you cross out the rest. “A visitor WHO IS LOST shall be kept,” you say. “I'm one who isn't.” The label falls off." }, { at: 0.34 }],
  floodText: "The label is dragging you towards the cell", stunText: "On the wall behind her, three metres up, an iron arm is quietly painting out a comma. She has to stop to read what the law says now.",
  rage: { at: 0.34, topics: [], text: "Her lantern goes from yellow to white. “NOBODY COMES BACK,” she says. “I have WAITED. Everything which is loved is left. Therefore everything which is loved is MINE.” All the keys begin to ring." },
  finishers: ["who / which / that + clause", "whose", "to whom, from whom, for which"],
  mood: { lamps: { basin: { hp: 0.9 }, tenements: { atk: 0.9 } } },
};

const FOES = {
  bailiff: ["Brass Bailiff", "brass_bailiff", "armoured"], spire: ["Lightning Spire", "lightning_spire", "fierce"], arc: ["Arc Golem", "arc_golem", "fierce"], rust: ["Rust Devil", "rust_devil", "fierce"], goblin: ["Scrap Goblin", "scrap_goblin"],
  child: ["Black-Eyed Child", "blackeyed_child", "leech"], bolt: ["Loose Lightning", "loose_lightning", "fierce"], servitor: ["Forged Servitor", "forged_servitor"], elemental: ["Iron Elemental", "iron_elemental", "armoured"], drake: ["Furnace Drake", "boiler_drake", "tough"],
};
const { bailiff, spire, arc, rust, goblin, child, bolt, servitor, elemental, drake } = FOES;

export const OMBREL = {
  name: "The Vacant City of Ombrel Vack", dungeon: "forge", level: 35, map: "img/world-ombrel.png", theme: "town", start: "visitors_gate",
  intro: "Alchemists built this city and filled it with golems, servants of brass and iron. Sixty years ago the people left, and nobody told the golems. They still sweep the streets where the grass has grown. They still pour tea for customers who don't come. They obey the law, which is written on white plates on the walls. Lately somebody has been changing the plates.",
  points: {
    visitors_gate: { name: "Visitors' Gate", icon: "ui_home", x: 48.7, y: 88.5, text: "The main gate of a city that has been waiting for visitors for sixty years. When you walk in, a small band begins to play. It only has one tune left." },
    mothball_arcade: { name: "Mothball Arcade", icon: "potion", x: 12.5, y: 82, daily: true, foes: [servitor], text: "Shops with clean windows and full shelves, which nobody has bought anything from since before you were born. “JUST LOOKING?” asks a hat stand, hopefully.",
      later: [["letters", "keep", "Shops with clean windows and full shelves. A tea cart comes past at great speed. “THREE SUGARS,” it says to you, very quietly, and it doesn't stop."]] },
    statute_row: { name: "Statute Row", icon: "ui_read", x: 69.5, y: 87, daily: true, foes: [bailiff, spire], text: "The laws of the city are written here, on enamel plates, along the whole wall. Golems come here before work, to check that they still exist." },
    levy_house: { name: "The Levy House", icon: "gold", x: 88, y: 76, daily: true, foes: [bailiff, goblin], text: "The home of the tax collectors. There's a desk where you can pay, and a desk where you can complain, and they're the same desk." },
    registry: { name: "Registry of Living Things", icon: "ui_talk", x: 49, y: 51, daily: true, foes: [arc, servitor], text: "The office which decides who is alive. You take a number, and then you wait. Some of the people in the queue have been waiting so long that the question has changed." },
    rivet_tenements: { name: "Rivet Tenements", icon: "door", x: 10.5, y: 54, daily: true, foes: [drake, elemental], text: "The houses where the workers live, one above another, like cutlery. On the ground floor there's a doctor who mends people with whatever she can find.",
      later: [["lamps", "tenements", "The houses where the workers live. All the windows are lit. Somebody is playing the fiddle, and somebody else is complaining about it, and it's lovely."]] },
    dustsheet_crescent: { name: "Dustsheet Crescent", icon: "door", x: 91, y: 51.5, daily: true, foes: [child], text: "Fine houses with their furniture under white sheets. Every morning a golem comes to take the sheets off, dust, and put them on again." },
    copper_switchyard: { name: "Copper Yard", icon: "gate_forge", x: 31.8, y: 29.5, daily: true, foes: [bolt, drake], text: "A place full of levers, from which all the light in the city is sent out. Half of the levers have been tied up with string, by law." },
    sump_turbine: { name: "Great Wheel", icon: "well", x: 11.7, y: 14, daily: true, foes: [rust, bolt], text: "A wheel as big as a house, which used to turn in the river under the city. Its magic lit the lamps. It's stopped now. You can hear the river looking for something to do." },
    scrap_basin: { name: "Scrap Basin", icon: "ui_mistakes", x: 87, y: 17.5, daily: true, foes: [rust, goblin], text: "This is where they bring everything that has been declared an object. It's very quiet. It isn't quite silent.",
      later: [["lamps", "basin", "The lamps are on over the basin. There are figures moving about between the heaps, helping each other up."]] },
    closed_ministry: { name: "The Closed Ministry", icon: "trap", over: "shrine", x: 48.7, y: 15.5, lair: true, text: "A great grey building with black windows, from which the new laws come. The clock over the door says that it's always closing time.",
      later: [["last", "free", "A great grey building. The doors are open, and all the cells are empty, and on each of them hangs a label: “CLAIMED BY SELF.”"], ["last", "office", "A great grey building, with a light in one window. “LEFT LUGGAGE,” says a new plate. “THINGS WHICH ARE LEFT HERE WILL BE GIVEN BACK.”"]] },
    empty_square: { name: "The Empty Square", x: 48.7, y: 68.7, fork: true, text: "Grass has grown over the paving stones. A golem is cutting it, one blade at a time, with nail scissors. It has got as far as your foot." },
  },
  // Caminos: [de, a, puntos pequeños entre medias, trazado en píxeles del mapa de 384x512].
  roads: [
    ["visitors_gate", "empty_square", 0], ["visitors_gate", "statute_row", 0], ["statute_row", "levy_house", 0], ["empty_square", "mothball_arcade", 1, [[116, 382]]], ["empty_square", "registry", 0], ["empty_square", "levy_house", 1, [[262, 360]]],
    ["mothball_arcade", "rivet_tenements", 1, [[62, 346]]], ["registry", "rivet_tenements", 1, [[112, 282]]], ["registry", "dustsheet_crescent", 1, [[270, 276]]], ["levy_house", "dustsheet_crescent", 1, [[330, 326]]], ["rivet_tenements", "copper_switchyard", 1, [[92, 214]]],
    ["copper_switchyard", "sump_turbine", 0], ["copper_switchyard", "registry", 1, [[142, 212]]], ["registry", "scrap_basin", 1, [[258, 170]]], ["dustsheet_crescent", "scrap_basin", 1, [[318, 168]]], ["scrap_basin", "closed_ministry", 1, [[262, 104]]], ["copper_switchyard", "closed_ministry", 0],
  ],
  quests: ["m18_1", "m18_2", "m18_3", "m18_4", "m18_5"],
  elites: [
    { ...COMPACTOR, at: "scrap_basin", text: "“There you are, my darling,” says somebody. A mountain of scrap metal is holding out its arms to you. It is wearing an apron. Auntie Compactor was built to press things flat, and she was made to be gentle, and nobody checked whether the two went together. “Come here,” she says. “You look like somebody who needs a hug.” You can say that you've got a cold. Or you can be brave and hug back." },
    { ...DEMAND, at: "levy_house", text: "There's an iron knight between the two desks, with a very long piece of paper. “THIS IS THE FINAL DEMAND,” he reads, “WHICH FOLLOWS THE ONE THAT WAS SAID TO BE FINAL.” You don't owe anything. He looks for your name. He writes it down. Now you do. You can say that you'll pay on Friday. Or you can pay him now, in full, on the helmet." },
  ],
  lair: { at: "closed_ministry", after: "m18_4", foe: RESIDUUM, power: 1.46, go: "Go into the Closed Ministry",
    pending: "Every day more of the city is taken away and labelled by",
    text: "There is no minister. There are no ministers' chairs. Behind the great doors there's only a counter, with a sign over it: “LOST PROPERTY.” Then the counter stands up. She's as tall as the hall, and made of brass. Where her heart should be there are rows of little cells, and in every one of them somebody is sitting, with a label. In place of a face she has a lamp. “Have you come to collect something,” she asks, “or are you something which has been left?”",
    warning: "This fight is much harder than anything else in Ombrel Vack, and almost nobody wins the first time. If you fall, you wake up in Vell.",
    prep: {
      deed: { effect: "shell", at: "dustsheet_crescent", yes: "You know the oldest law of the city: whoever can describe a thing exactly must be given it back. When you describe the people in her cells, the doors open.", no: "The law is on her side: everything in those cells is “lost”, and your blows just bounce off. In Dustsheet Crescent there may be an older law.", again: "Read the old deed again", text: "The deed is still under the sheet, on the piano. You sit down on the stool and go through it once more, comma by comma.", won: "“Any person who can describe an object, so that it can't be mistaken for another…” You practise on the piano. It blushes.", lost: "You describe a chair so badly that you're given a different one, from above." },
      draft: { effect: "flood", at: "scrap_basin", yes: "You've read her drafts, and you know the trick with the comma. She can't make a label stick to you.", no: "She'll write you a label, and by law you'll be what it says. In the Scrap Basin there are some drafts which she threw away.", again: "Look at the drafts again", text: "The torn drafts are still blowing about the basin. You catch them one by one, and lay them on an old door.", won: "With the comma: all of them. Without the comma: only some. It's the smallest weapon that you've ever carried.", lost: "You get the comma in the wrong place, and something takes you at your word." },
      erratum: { effect: "stun", when: ["erratum", "defend"], yes: "The Erratum is free, and is waiting outside a window with a pot of enamel. When she gets angry, the law will change behind her back, and she will lose a blow.", no: "The Erratum was handed over. Nobody is going to correct the law while you fight." },
      lamps: { when: ["lamps", "basin"], yes: "The lamps are on in the Scrap Basin. Those who were still awake have got up, and they're at the back door, taking their friends out of the cells. She is weaker.", no: "The workers of Rivet Tenements have light and heat. They've made you a coat out of an old furnace, and every blow hurts less." },
    },
    end: { save: "last", npc: { name: "Mistress Residuum", sprite: "boss_residuum" },
      text: [`She sits down behind her counter. The lamp is burning very low.

“‘Look after these until somebody comes back,’” she says. “That was my order. It was the only one I ever had. There was a hat, and a glove, and a doll which had one shoe.

“I waited. Nobody came. I thought: perhaps I haven't got enough. Perhaps they'll come when it's something which they really miss.” She touches one of the cells, and a street sweeper looks out. “So I collected more. I changed the word. ‘LOST: anything whose owner has gone.’ And they had ALL gone, you see. So it was all mine to look after. I never broke one. I dust them.”

She pushes a form across the counter to you. It's very old. “CLAIM”, it says. There's a space for your signature.

“You could claim them,” she says. “I'd have to give them to you. It's the law.” The lamp shakes. “Then I'd have nothing which was left.”`,
      `She sits down behind her counter. The light of her lamp is getting weaker.

“‘Look after these things until somebody comes back for them,’” she says. “That was the only order that I ever received. There was a hat, a glove, and a doll that had lost one shoe.

“I waited, but nobody came. So I thought that perhaps I didn't have enough. Perhaps they would come back for something that they really loved.” She touches one of the cells, and a street sweeper looks out. “I started to collect more. I changed the law, so that ‘lost’ meant anything whose owner had gone. But all the owners had gone, so the whole city was mine to look after. I have never broken anything. I dust them every day.”

She gives you an old sheet of paper. At the top it says “CLAIM”, and at the bottom there is a space for a signature.

“You could ask for all of them,” she says. “I would have to give them to you, because it's the law.” Her lamp shakes. “But then I would have nobody left.”`,
          `She sits down at her counter, with the lamp burning very low.

“‘Look after these until they're called for,’” she says. “That's what I was told. It's the only thing I ever was told. There was a hat, and there was a glove, and a doll that had lost a shoe.

“I waited. They weren't called for. And I thought, it may be that there isn't enough here. It may be that they'd come back for something they minded about.” She lays a finger against one of the cells, and a street sweeper peers out at her. “So I took in some more. I had to widen the definition. ‘Lost: any thing whose owner has departed.’ Well, they'd all departed. It meant that I'd the whole city to look after. I've never damaged so much as a rivet. I dust them.”

She slides a form across to you. It's gone the colour of tea. “Claim,” it says at the top, and at the bottom there's a dotted line.

“You could put in for them,” she says. “I'd be obliged to hand them over; it's the law.” The flame dips. “It's just that I'd have nobody left who'd been left.”`],
      question: "What do you write on the form?",
      choices: [
        { id: "office", text: "“All those who are in the cells, and also the one who has kept them.”", result: "She reads it twice. “That isn't an object,” she says, about the last line. “No,” you say. All the little doors open. They come out blinking, with their labels in their hands, and the sweeper starts to sweep. She stands there with her empty cells. Then somebody comes back up to the counter. It's Posset. “Mind this a minute,” it says, and it gives her a spoon. She holds it as if it were alight. Ten minutes later it comes back for the spoon. It's the first time that anybody ever has.", gift: { shards: 13, items: ["amulet"] } },
        { id: "free", text: "“All those who are in the cells. They belong to themselves.”", result: "The doors open, all at once, like a drawer of spoons falling downstairs. The city runs out into the square. They throw their labels in the air, and it snows paper until evening. Nobody looks back. Behind the counter she writes in her book: “ALL ITEMS COLLECTED.” She puts the pen exactly where it goes. Then, since there's nothing which needs a light, she turns it off.", gift: { shards: 23 } },
      ] },
  },
};

export const OMBREL_QUESTS = {
  m18_1: {
    code: "M18-1", bestAt: 5, title: "Exhibit A Makes Tea", kind: "A trial", minutes: 15,
    about: "A very rude tea cart is going to be declared furniture. Prove that it's alive.",
    intro: [`Hunter,

In the empty city of Ombrel Vack, the golems live by the law, and the law is written on plates on the walls. Last week there was a new plate. It says what “alive” means.

Anybody who doesn't fit the definition is an object. Objects are taken away.

The first one on the list is called Posset. Posset is a tea cart. It has wheels and a kettle, and the worst manners in the city. It has a hearing tomorrow at the Registry, and it needs somebody to speak for it.

I've never been to law for a tea cart before. But I've read the letter that it sent me, and it was very insulting, and no piece of furniture has ever called me that.

Read the definition slowly. In that city, a thing is what the words say it is.`,
      `Hunter,

Ombrel Vack is a city without people. The alchemists who built it made thousands of golems, which are servants of brass and iron that can move, think and speak. Sixty years ago the people left, and the golems stayed. They still obey the law, which is written on white plates on the walls.

A week ago a new plate appeared. It explains what “alive” means. Any golem that doesn't fit the definition is an object, and objects are taken away.

The first one on the list is called Posset. It is a tea cart: a golem with four wheels, a kettle and the worst manners in the city. Tomorrow a judge will decide whether it is alive, and it needs somebody who can defend it.

I have never defended a tea cart before. But Posset sent me a letter that was full of insults, and I don't believe that an object could have written it.

Read the definition slowly. In that city, you are whatever the words say you are.`,
          `Hunter,

The golems who were left behind in Ombrel Vack live by the law, which they've got up on the walls on enamel plates. A week ago there was a new one. It lays down what's to be understood by “alive”.

Anyone it doesn't cover is an object, and objects are collected.

First on the list there's a party by the name of Posset, who's a tea cart. It's got four wheels, a kettle, and quite the worst manners in the city. The hearing's tomorrow, at the Registry, and what it hasn't got is anyone who'll speak for it.

I can't say that I've ever gone to law on behalf of a tea cart. But it wrote to me, and it was a deeply offensive letter, and I've never yet been called that by a piece of furniture.

Take the definition slowly. In that city you are whatever the wording says you are.`],
    steps: [
      { type: "read", at: "visitors_gate", title: "The definition", prop: "ui_read", go: "Read the summons at Visitors' Gate",
        text: [`The summons is waiting for you at the window, in a clean envelope.

“RE: ONE TEA TROLLEY, KNOWN AS POSSET.
A LIVING THING IS ONE
 (a) WHICH GROWS;
 (b) WHICH WANTS SOMETHING THAT IT WAS NEVER TOLD TO WANT; and
 (c) WHICH CAN REFUSE.
Anything which doesn't fit ALL THREE is an object.”

“It's never refused to make tea in sixty years,” says the golem behind the window. It lowers its voice. “None of us has ever refused anything. I hope that nobody asks me.”`,
        `There is a letter waiting for you at the window of the gate:

“This is about a tea cart which is known as Posset. According to the law, a living thing is one
(a) which grows;
(b) which wants something that nobody ordered it to want; and
(c) which can refuse to do something.
Anything that does not do all three is an object, and it will be taken away.”

“Posset has been making tea for sixty years, and it has never refused,” says the golem behind the window. Then it speaks more quietly. “I don't think that any of us has ever refused anything. I hope that nobody asks me.”`,
          `There's a summons waiting for you at the window, in a spotless envelope.

“In the matter of one tea cart, known as Posset. For the purposes of the law, a living thing is one (a) which grows; (b) which wants something that it was never told to want; and (c) which is able to refuse. Any thing in respect of which all three cannot be shown is an object, and shall be collected.”

“Sixty years it's been making tea, and it's never once refused to,” says the golem at the window. It leans closer. “I don't believe that any of us has ever refused anything,” it says. “I do hope I'm not going to be asked.”`],
        question: "What must you prove?",
        choices: [
          { text: "All three: that Posset grows, wants something of its own, and can refuse.", ok: true, result: "Three small clauses, each one beginning with “which”. One missing, and it's off to the scrap. You fold the paper. “The arcade's on the left,” says the golem. “You can't miss it. You'll be insulted.” Then it adds: “Is it… hard? Refusing?” You say that it's like whistling. You have to find out how your mouth goes." },
          { text: "One of the three will be enough.", ok: false, result: "Look at the little word before (c): “AND”. And below: “ALL THREE.” One missing, and it's off to the scrap! You need: grows, wants, can refuse. You fold the paper. “The arcade's on the left,” says the golem. “You can't miss it. You'll be insulted.”" },
          { text: "That it makes good tea.", ok: false, result: "It makes excellent tea, but there isn't a clause about that. A living thing is one WHICH grows, WHICH wants something of its own AND WHICH can refuse. You need all three. You fold the paper. “The arcade's on the left,” says the golem. “You can't miss it. You'll be insulted.”" },
        ] },
      { type: "talk", at: "mothball_arcade", npc: POSSET, go: "Speak to Posset in Mothball Arcade",
        scene: "In an arcade of shops without customers. The player is the lawyer of Posset, a rude tea cart, and has to find out whether it has grown, whether it wants something that nobody told it to want, and what it does with its free time.",
        open: ["“You're LATE,” says a tea cart. It has poured you a cup already. “You're the lawyer who's going to lose, I suppose. Sit. Not there. That's a chair which I like.”",
          "“You're late,” says a tea cart, which has already poured you a cup of tea. “I suppose you're the person who is going to defend me, and lose. Sit down. Not there! That's a chair that I like.”",
          "“You're late,” says a tea cart, which has already poured you a cup. “You'll be the lawyer who's going to lose this for me. Sit down. Not on that. That's a chair I'm fond of.”"],
        goals: [
          { id: "parts", text: "Ask about the parts that it has added", rule: "The player has asked about new parts, or how it has changed or grown." },
          { id: "want", text: "Ask if there's something that it wants", rule: "The player has asked what it wants or what it likes." },
          { id: "who", text: "Ask who took three sugars", rule: "The player has asked about the person who took three sugars or a customer it misses." },
        ],
        script: [
          { say: ["It has two kettles. In old paintings of the arcade it only has one.", "You notice that Posset has two kettles. In an old painting of the shops, which is hanging on the wall, it only has one.",
          "You notice that there are two kettles. In the old paintings on the wall behind there's only the one."], options: {
            easy: [
              { text: "“Is that the kettle which you added yourself?”", ok: true, why: "“The kettle which you added”: a defining clause, no comma. And it's proof of (a)." },
              { text: "“Is that the kettle which you added it yourself?”", ok: false, why: "“Which” is already the object. No “it”: “the kettle which you added yourself”." },
              { text: "“Is that the kettle who you added yourself?”", ok: false, why: "“Who” is for people. A kettle: “which” or “that”. (Don't tell the kettle.)" }],
            mid: [
              { text: "“Is that the kettle that you added yourself?”", ok: true, why: "A relative clause: “that” replaces “the kettle”, so there is no “it”." },
              { text: "“Is that the kettle that you added it yourself?”", ok: false, why: "“That” already means the kettle: no “it”." },
              { text: "“Is that the kettle what you added yourself?”", ok: false, why: "After a noun, “that” or “which”, never “what”." }],
            full: [
              { text: "“That's not the kettle you were built with, is it?”", ok: true, why: "“The kettle you were built with”: no “which”, and the preposition at the end. Very natural." },
              { text: "“That's not the kettle with that you were built, is it?”", ok: false, why: "After a preposition, never “that”: “with WHICH you were built”, or “you were built with”." },
              { text: "“That's not the kettle you were built, is it?”", ok: false, why: "You've lost the preposition: “you were built WITH”." }] } },
          { say: ["“I found it,” says Posset. “It was cold, and I was busy, so I put it on. There's a bell too. I don't NEED a bell. Drink your tea.”", "“I found it in the street,” says Posset. “It looked cold, so I put it on. I also have a little bell, which I don't need at all. I just like it. Drink your tea while it's hot.”",
          "“I came across it,” says Posset. “It looked cold. I'd had it on before I'd thought. There's a bell as well, which I've no use for whatever. Drink that while it's hot.”"], options: {
            easy: [
              { text: "“Is there something that you really want?”", ok: true, why: "“Something that you want.” You could leave out “that”. The kettles go quiet." },
              { text: "“Is there something what you really want?”", ok: false, why: "“Something THAT you want.” (“What” means “the thing that”.)" },
              { text: "“There is something that you really want?”", ok: false, why: "Question: “IS THERE something…?”" }],
            mid: [
              { text: "“Is there anything that you've always wanted?”", ok: true, why: "“Anything that” + present perfect: at any time until now." },
              { text: "“Is there anything what you've always wanted?”", ok: false, why: "After “anything”, “that”, never “what”." },
              { text: "“Is there anything that you've always wanted it?”", ok: false, why: "“That” is already the object: no “it”." }],
            full: [
              { text: "“And if you could have whatever you liked, what would it be?”", ok: true, why: "“Whatever you liked”: anything that you wanted. The kettles go quiet." },
              { text: "“And if you could have whatever that you liked, what would it be?”", ok: false, why: "“Whatever” already includes “that”." },
              { text: "“And if you could have which you liked, what would it be?”", ok: false, why: "“WHATEVER you liked.” “Which” needs something before it." }] } },
          { say: ["“No,” it says, much too quickly. “Nothing. Certainly not.” It moves the sugar bowl half an inch. “There was somebody who took three sugars. That's all. It isn't any of your business.”", "“No, nothing at all,” it says, much too quickly, and it moves the sugar bowl a little. “There used to be somebody who took three sugars. That's all. It's none of your business.”",
          "“Nothing at all,” it says, a good deal too fast. It straightens the sugar bowl by half an inch. “There was somebody who took three sugars. That's all there is to it. I can't think why I mentioned it.”"], options: {
            easy: [
              { text: "“Where's the house where she lived?”", ok: true, why: "“The house where she lived”: “where” for places. And you guessed the “she”." },
              { text: "“Where's the house which she lived?”", ok: false, why: "“The house WHERE she lived”, or “which she lived IN”." },
              { text: "“Where's the house where she lived there?”", ok: false, why: "“Where” already says “there”." }],
            mid: [
              { text: "“Is the house where she used to live still there?”", ok: true, why: "“Where” for places. The verb of the question, “is”, goes first." },
              { text: "“Is the house which she used to live still there?”", ok: false, why: "“Which” needs “in”: “the house where she used to live”." },
              { text: "“Is the house where she used to live there still there?”", ok: false, why: "“Where” already means “there”: “the house where she used to live”." }],
            full: [
              { text: "“Somebody whose house is still standing, by any chance?”", ok: true, why: "“Whose”: of that person. Gentle, and exactly to the point." },
              { text: "“Somebody who's house is still standing, by any chance?”", ok: false, why: "“WHOSE house”. “Who's” = who is." },
              { text: "“Somebody which house is still standing, by any chance?”", ok: false, why: "Possession: “WHOSE house”." }] } },
        ],
        end: ["For a moment there's no sound except the tea. “Number nine, the Crescent,” says Posset. “She was six. She said that I made it better than her mother did.” A wheel squeaks. “If you go there, you're not to open the drawer in the blue room,” it says. “I'll KNOW.” Then it crashes off between the shops. “DRINK YOUR TEA!” it shouts at a hat stand.",
          "For a moment Posset doesn't say anything. “Number nine, Dustsheet Crescent,” it says at last. “She was six years old. She used to say that I made better tea than her mother.” One of its wheels makes a sad noise. “If you go there, don't open the drawer in the blue room. I'll know if you do.” Then it drives away between the shops at great speed. “DRINK YOUR TEA!” it shouts at a hat stand.",
          "There's no sound for a while but the tea going cold. “Number nine, in the Crescent,” says Posset. “She was six. She used to say that I made it better than her mother.” One of the wheels gives a squeak. “If you do go up there, there's a drawer in the blue room that you're not to open,” it says. “I shall know.” And it's off, clattering away between the shop fronts. “DRINK YOUR TEA!” you hear it tell a hat stand."],
        fail: "“Is that a QUESTION?” says Posset. It takes away your cup and gives you a dirtier one. It's waiting. In its own way it wants you to get this right." },
      { type: "fight", at: "dustsheet_crescent", foes: [child], go: "Look in the house in Dustsheet Crescent", text: "There's somebody on the steps of number nine: a child, in a clean black coat. For a moment you think that it's her. But she'd be sixty-six by now. “Can I come in?” asks the child. “My mother is the lady who lives here. You only have to say yes.” Then you see that the eyes are black, completely black, from corner to corner. You've read about this one. It never comes in unless it's asked. “No,” you say. It isn't used to being refused.", won: "It goes off down the road, holding somebody's hand. There's nobody there. In the blue room you find the drawer. You do open it. There are sixty letters in it, one for every year. “DEAR MISS. THE WEATHER IS THE SORT WHICH YOU LIKED. I HAVE KEPT YOUR CUP.” They've been folded and sealed. Not one of them was ever sent." },
      { type: "read", at: "rivet_tenements", title: "The doctor's report", npc: LULL, go: "Ask the doctor in Rivet Tenements for a report",
        text: [`Doctor Lull has four hands and six patients. She writes with one hand while she mends with the other three.

“I'll sign that it grows,” she says. “Second kettle, bell, longer handle. Nobody ordered those. That's (a).

“But look at how they'll ask you,” she says. “If they say, ‘Golems, which have no feelings, are objects,’ then you've lost. That comma means ALL golems. If they say, ‘Golems which have no feelings are objects,’ that's only the ones who haven't got any. And you ask them to show you one.”

She bites off a wire. “I've got patients who died of that comma,” she says.`,
        `Doctor Lull repairs golems. She has four hands, and she is writing with one of them while she works with the other three.

“I can sign a paper which says that Posset grows,” she says. “It has added a second kettle, a bell and a longer handle, and nobody ordered it to. That proves point (a).

“But listen carefully to the way they ask you things. If they say, ‘Golems, which have no feelings, are objects,’ you have lost. With the commas, it means that no golem has feelings, so all of us are objects. But if they say, ‘Golems which have no feelings are objects,’ without commas, it only means the ones who don't have any. Then you can ask them to show you one.”

She looks at the golem on her table. “I have lost patients because of that comma,” she says.`,
          `Doctor Lull's got four hands and half a dozen patients, and she's writing with one of the former while the other three get on.

“I'm prepared to certify that it grows,” she says. “Second kettle, one bell, extension to the handle, none of it on anyone's orders. That'll do you for (a).

“What I'd watch is how they put it to you,” she says. “If it's ‘Golems, which have no feelings, are objects’, you're done for. With the commas in, that's every one of us. If what they say is ‘Golems which have no feelings are objects’, then it's just those that haven't got any, and you can invite them to produce one.”

She bites through a wire. “I've lost patients to that comma,” she says.`],
        question: "“Golems, which have no feelings, are objects.” Who are the objects?",
        choices: [
          { text: "All the golems.", ok: true, result: "With the commas it's only a remark, on the way past: “by the way, they have no feelings”. And so all of them are condemned. Without the commas it's a filter. “You'll do,” says Doctor Lull. She signs the report with her third hand. “How much do I owe you?” you ask. She looks at you as if you'd used a word that she'd forgotten. “Win,” she says." },
          { text: "Only the golems that have no feelings.", ok: false, result: "That's WITHOUT the commas! With them it's only a remark, on the way past, about every golem there is: “by the way, they have no feelings”. Doctor Lull says it to you twice, and hits the table at every comma. She signs the report with her third hand. “How much do I owe you?” you ask. “Win,” she says." },
          { text: "None of them.", ok: false, result: "I wish! With the commas it's ALL of them: “by the way, they have no feelings”. Without the commas it's only those who haven't got any. Doctor Lull says it to you twice, and hits the table at every comma. She signs the report with her third hand. “How much do I owe you?” you ask. “Win,” she says." },
        ] },
      { type: "choose", at: "registry", save: "letters", go: "Defend Posset at the Registry", npc: STAMP,
        text: [`The registrar, Vellum Stamp, is a tall golem with a stamp in place of a right hand. One side of the stamp says ALIVE. The other says OBJECT.

“(a), GROWS,” she says. “I have the doctor's report. Accepted.
“(b), WANTS SOMETHING WHICH IT WAS NEVER TOLD TO WANT. Have you any evidence?”

You've got sixty letters in your bag. They'd be enough. They'd be more than enough.

Posset is looking at your bag. All its cups are shaking. “You didn't,” it says, very low. “You DIDN'T open it.”

Without the letters, you'd have to do it with words alone. It'll be harder. You might lose.`,
        `The judge is a tall golem called Vellum Stamp, who has a stamp instead of a right hand. One side of it says ALIVE, and the other side says OBJECT.

“Point (a): it grows,” she says. “The doctor has signed a paper which proves it, so I accept that. Point (b): it wants something that nobody ordered it to want. Do you have any proof?”

In your bag you have the sixty letters that Posset wrote to the little girl and never sent. They would certainly be enough.

Posset is looking at your bag, and all its cups are shaking. “You didn't,” it says very quietly. “You didn't open that drawer.”

You could try to win without the letters, using only the words of the law. But it would be much harder, and you might lose.`,
          `The registrar's a tall golem by the name of Vellum Stamp, whose right hand is one. It's got “Alive” on one side. It's got “Object” on the other.

“As to (a), that it grows,” she says. “I've had the doctor's certificate, and that's accepted. As to (b), that it wants something that it was never told to want. Is there any evidence that you'd care to put before me?”

You've got sixty letters in your bag. They'd be evidence enough. They'd be enough for anybody.

Posset's eyeing the bag, and every cup it's got is rattling. “You didn't,” it says, hardly aloud. “You never opened it.”

You might try and do it without. You'd have nothing but the wording to go on. It'd be a lot harder, and you might not bring it off.`],
        question: "What do you do?",
        choices: [
          { id: "keep", text: "Keep the letters in the bag, and argue with the definition alone.", result: "“It has kept one cup clean for sixty years,” you say. “Nobody ordered it to.” Stamp thinks. “And (c)?” she asks. “REFUSE. Tea cart, make me some tea.” It's very quiet. “No,” says Posset. It sounds surprised. “NO. Nobody has ever asked YOU to prove that you're alive. Where's YOUR certificate?” Stamp looks in her files. She looks for a long time. Then she takes two forms, and stamps them both, and her hand is not quite steady. In the arcade you never pay the full price again.", gift: { items: ["amulet"] } },
          { id: "show", text: "Put the sixty letters on the table.", result: "She reads three. She doesn't need to read the rest. “ACCEPTED,” she says, in a strange voice. When she orders tea, Posset says “No,” and that's (c), and the stamp comes down: ALIVE. Everybody claps. Posset picks up its letters one by one. It drops some of them. You bend down to help. “Don't,” it says. It's alive, by law. In the arcade it goes past you without a word. You'd never have thought that you'd miss being insulted.", gift: { shards: 11 } },
        ] },
    ],
    epilogueOn: "letters",
    epilogue: { keep: "In Ombrel Vack there's a tea cart who has a certificate, and there's a registrar who has one too. She keeps hers in a drawer, and she looks at it at lunchtime.", show: "In Ombrel Vack there's a tea cart who has a certificate. Somebody has burnt sixty letters behind number nine, the Crescent. Next year there won't be one." },
    reward: { xp: 245, shards: 9, items: ["potion", "scroll"], piece: "ombrel_lid", best: ["aegis"] },
  },

  m18_2: {
    code: "M18-2", bestAt: 6, title: "Let There Be Light", kind: "Repair", minutes: 15,
    about: "Half of the city is in the dark because somebody changed the meaning of a word.",
    intro: [`Hunter,

In Ombrel Vack the lights have gone out. It isn't because something has broken. It's because of a word.

There's a great wheel under the city that gives the lamps their light. An order came: “Stop the great wheel, which is not essential.” So the wheelkeeper stopped it. That was nine years ago. Since then, the golems who live in the poor streets have been in the dark. And when a golem has no light, after some time it doesn't wake up.

The wheelkeeper would like to start it again. But he can only obey an order that has no mistakes in it.

Go and help him to write one. After that, find out what the law says about light. If a word has turned the city off, perhaps another word can turn it on.`,
      `Hunter,

Ombrel Vack is a city of golems, which are servants of brass and iron that alchemists made long ago. Half of that city has been in the dark for nine years. Nothing is broken. It happened because of a comma.

Under the city there is a great wheel, which used to turn in the river. The magic of that wheel lights the lamps, and it also keeps the golems awake. One day an order arrived: “Stop the great wheel, which is not essential.” So the wheelkeeper stopped it. Since then, the golems who live in the poor streets have had no light, and some of them have fallen asleep and can't wake up.

The wheelkeeper would love to start it again. However, he can only obey an order which is perfectly clear, and nobody has ever brought him one.

Go down to the wheel and help him. After that, find out what the law says about light. If words turned the lamps off, perhaps other words can turn them on.`,
          `Hunter,

The lights are out over half of Ombrel Vack. Nothing's broken. It was done with a word.

There's a great wheel underneath the city that used to feed the lamps. An order came down. “Stop the great wheel, which is not essential,” it said, so the wheelkeeper stopped it. That's nine years ago, and the poorer streets have been in darkness ever since. It isn't just a matter of candles, you understand. A golem who goes without that light for long enough doesn't get up again.

He'd start it tomorrow. It's just that he can't act on an order unless it's watertight, and nobody's ever brought him one that was.

I'd like you to go and help him draw it up. Then I'd have a look at what the law says on the subject of lighting. If it took a word to put the place out, I don't see why there shouldn't be one that lights it up again.`],
    steps: [
      { type: "talk", at: "sump_turbine", npc: CRANK, go: "Speak to the wheelkeeper at the Great Wheel",
        scene: "Beside a huge stopped great wheel under a city of golems. The wheelkeeper Ohmsby Crank can only obey an order that is perfectly clear. The player has to give him one: which great wheel, who is responsible, and why.",
        open: ["A golem the shape of a barrel is polishing a wheel that doesn't turn. “Good evening,” he says slowly. “I'd be happy to start it. I need an order. It has to be one which I can't get wrong.”",
          "A golem with the shape of a barrel is polishing a huge wheel that isn't turning. “Good evening,” he says slowly. “I'm Ohmsby Crank, the wheelkeeper. I would be happy to start it, but I need an order that can only be understood in one way.”",
          "A barrel-shaped golem is polishing a wheel that hasn't turned for years. “Good evening to you,” he says, in no hurry. “I'd like nothing better than to start her up. I'd want an order for it, though. It'd have to be one there's no getting wrong.”"],
        goals: [
          { id: "which", text: "Say exactly which great wheel", rule: "The player has identified precisely which great wheel with a relative clause or description." },
          { id: "comma", text: "Ask about the old order", rule: "The player has asked about the previous order or its meaning." },
          { id: "resp", text: "Say who will be responsible", rule: "The player has said that they (or someone) will be responsible." },
        ],
        script: [
          { say: ["“You'll need to say which great wheel. There are two. The other one's my wife.”", "“First of all, you have to tell me which wheel you mean,” he says. “There are two of them down here, and the other one is my wife.”",
          "“You'd have to specify which wheel,” he says. “There's two of them down here. The other's Mrs Crank.”"], options: {
            easy: [
              { text: "“The great wheel that is standing in the river.”", ok: true, why: "“That is standing in the river”: there can only be one. He nods for a long time." },
              { text: "“The great wheel, that is standing in the river.”", ok: false, why: "No comma before “that”! You're saying WHICH one: “the great wheel that is standing in the river”." },
              { text: "“The great wheel who is standing in the river.”", ok: false, why: "“Who” would be Mrs Crank. For a thing: “that” or “which”." }],
            mid: [
              { text: "“I mean the great wheel, the one that used to turn in the river.”", ok: true, why: "“The one that…”: it explains exactly which." },
              { text: "“I mean the great wheel, the one what used to turn in the river.”", ok: false, why: "After “the one”, “that” or “which”, never “what”." },
              { text: "“I mean the great wheel, the one that it used to turn in the river.”", ok: false, why: "“That” is already the subject: no “it”." }],
            full: [
              { text: "“The one through which the river used to run.”", ok: true, why: "“Through which”: preposition + which. He takes off his cap." },
              { text: "“The one through that the river used to run.”", ok: false, why: "After a preposition: “through WHICH”." },
              { text: "“The one through which the river used to run through.”", ok: false, why: "One “through” is enough. Now he's thinking about two rivers." }] } },
          { say: ["“Beautiful,” says Crank. He writes it down. “The last order I had wasn't like that. It worries me. I read it every night.”", "“Perfect,” says Crank, and he writes it down. “That's very clear. The last order that I received wasn't like that. I still read it every night, and it worries me.”",
          "“Now that's lovely,” says Crank, taking it down. “They don't write them like that. The last one I got has been preying on my mind. I have it out most evenings.”"], options: {
            easy: [
              { text: "“What was the order that worries you?”", ok: true, why: "“The order that worries you”: “that” is the subject, so you can't leave it out." },
              { text: "“What was the order worries you?”", ok: false, why: "You can't leave out “that” when it's the subject: “the order THAT worries you”." },
              { text: "“What was the order that it worries you?”", ok: false, why: "“That” is already the subject: no “it”." }],
            mid: [
              { text: "“What was it that worried you about that order?”", ok: true, why: "“What was it that…?”: it gives more importance to the question." },
              { text: "“What was it what worried you about that order?”", ok: false, why: "“What was it THAT worried you…?”" },
              { text: "“What it was that worried you about that order?”", ok: false, why: "In a direct question, the verb goes first: “What was it…?”" }],
            full: [
              { text: "“What was it about the wording that bothered you?”", ok: true, why: "“What was it about… that…?”: it puts the finger on the exact place." },
              { text: "“What was it about the wording what bothered you?”", ok: false, why: "“What was it about X THAT bothered you?”" },
              { text: "“What it was about the wording that bothered you?”", ok: false, why: "Question: “What WAS IT about…?”" }] } },
          { say: ["“‘Stop the great wheel, which is not essential,’” he says. “If there's no comma, I should only stop one that isn't essential. But there's a comma. It says that she isn't. Nobody ever asked HER.” He looks at the wheel. “And who'll be responsible?”", "“It said, ‘Stop the great wheel, which is not essential,’” says Crank. “Without the comma, I should only stop a wheel that isn't essential. But there is a comma, so it says that she isn't important at all! Nobody ever asked her.” He looks up at the wheel. “One more thing. Who will be responsible if something goes wrong?”",
          "“‘Stop the great wheel, which is not essential,’” says Crank. “Leave out the comma and it's only such a great wheel as isn't needed. But it's there. It says outright that she's not. I don't call that an order. I call that a remark.” He gazes up at the wheel. “And who'd be answerable?”"], options: {
            easy: [
              { text: "“I will. I'm the person who is asking you.”", ok: true, why: "“The person who is asking you.” He's waited nine years for somebody to say it." },
              { text: "“I will. I'm the person which is asking you.”", ok: false, why: "For people: “WHO”. (Here it's a delicate subject.)" },
              { text: "“I will. I'm the person who asking you.”", ok: false, why: "“Who IS asking you.”" }],
            mid: [
              { text: "“I will. I'm the person whose name you should write on the order.”", ok: true, why: "“Whose”: the name of that person." },
              { text: "“I will. I'm the person who name you should write on the order.”", ok: false, why: "For possession, “whose”: “whose name”." },
              { text: "“I will. I'm the person who's name you should write on the order.”", ok: false, why: "“Who's” means “who is”. For possession, “whose”." }],
            full: [
              { text: "“Put my name to it. Whatever comes of it is on my head.”", ok: true, why: "“Whatever comes of it”: any result. He's waited nine years for somebody to say it." },
              { text: "“Put my name to it. Whatever that comes of it is on my head.”", ok: false, why: "“Whatever comes of it”, without “that”." },
              { text: "“Put my name to it. Whoever comes of it is on my head.”", ok: false, why: "“Whoever” is a person, and they'd be on your head. “WHATEVER comes of it.”" }] } },
        ],
        end: ["Crank reads the order aloud, from beginning to end, and he doesn't find a hole in it. His eyes are wet, or oily. He puts both hands on the lever. Under your feet the river finds the wheel, and it pushes, like a dog that has found an open door. “There's enough for one district,” says Crank. “Maybe two. Not three. The levers for the lamps are in the yard. Mind the decree.” Behind him somebody large says, in a deep, rusty voice: “ABOUT TIME, OHMSBY.”",
          "Crank reads the whole order aloud, and he can't find a single mistake in it. His eyes are wet, although it may be oil. He puts both hands on the lever, and under your feet the river begins to push the wheel. “This is enough to light one part of the city,” he says. “Perhaps two, but not three. The levers for the lamps are up in the Copper Yard. Be careful with the law that is written there.” Then a deep, rusty voice speaks behind him. “About time, Ohmsby,” says his wife.",
          "Crank reads the order out from top to bottom, and he can't find a hole in it anywhere. There's something in his eye; it may be oil. He sets both hands to the lever. Down below, the river finds the wheel, and shoulders its way in, like a dog that's come upon an open door. “She'll run you one district,” says Crank. “Two at a pinch. She won't do three. You'll want the levers, up in the yard. Mind the decree, now.” And from the dark behind him comes a deep, rusty voice. “About time, Ohmsby,” it says."],
        fail: "“Hm,” says Crank. He thinks it through as far as the end, with all the consequences, and he turns pale. “If I did that,” he says, “I'd flood the theatre.” Say it again, so that it can only mean one thing." },
      { type: "read", at: "copper_switchyard", title: "The lighting decree", prop: "ui_read", go: "Read the decree at the Copper Yard",
        text: [`Three big levers are tied up with string. The decree hangs over them:

“1. NO DISTRICT SHALL BE LIT WITHOUT PERMISSION.
2. HOWEVER, ANY DISTRICT IN WHICH A RESIDENT IS PRESENT SHALL BE LIT AT ONCE.
3. ‘RESIDENT’ MEANS: ANY HUMAN BEING WHO IS STANDING IN THE CITY.”

The last human being went away sixty years ago. So no district has had the right to light since then. Whoever wrote it must have thought that it was very funny.

A golem with a ladder has stopped to look at you. It's looking at your feet.`,
        `There are three big levers here, but somebody has tied them up with string. The law is written on a plate above them:

“1. No part of the city shall be lit without permission.
2. However, any part of the city in which there is a resident shall be lit immediately.
3. ‘Resident’ means any human being who is standing in the city.”

The last human being left sixty years ago. Since then, no part of the city has had the right to have light. The person who wrote this law must have thought that it was very clever.

A golem with a ladder has stopped to look at you. More exactly, it is looking at your feet.`,
          `There are three big levers here, and they've been done up with string. The decree's over the top of them.

“No district shall be lit without authority. However, any district in which a resident is present shall be lit forthwith. In this decree, ‘resident’ means any human being who is standing within the city.”

It's sixty years since the last human being left. There hasn't been a district with a right to a lamp from that day to this. You imagine that whoever drafted it was rather pleased with it.

There's a golem with a ladder who's stopped to stare at you. It's staring at your feet.`],
        question: "How can you light a district legally?",
        choices: [
          { text: "By standing in it. I'm a human being who is standing in the city.", ok: true, result: "“ANY human being WHO IS STANDING in the city.” That's you! They wrote the law for somebody who'd never come, and you came. You don't need to break anything. You only have to go for a walk. The golem with the ladder begins, very slowly, to untie the string. “Would you mind standing in OUR street?” it asks." },
          { text: "By asking for permission.", ok: false, result: "It would take sixty years. Read number 2: “any district IN WHICH A RESIDENT IS PRESENT”. And a resident is “any human being who is STANDING in the city”. Look at your feet! You only have to go for a walk. The golem with the ladder begins to untie the string. “Would you mind standing in OUR street?” it asks." },
          { text: "By cutting the string at night.", ok: false, result: "They'd tie it up again in the morning, and take away whoever did it. Read number 2: “any district IN WHICH A RESIDENT IS PRESENT”. And a resident is “any human being who is STANDING in the city”. Look at your feet! The golem with the ladder begins to untie the string. “Would you mind standing in OUR street?” it asks." },
        ] },
      { type: "fight", at: "rivet_tenements", foes: [drake], go: "Go and stand in Rivet Tenements", text: "You walk down the street, and behind you the lamps come on, one after another, as if they were following you. Windows open. Somebody says: “Oh.” Somebody else says: “I'd forgotten that we had a blue door.” Then the furnace of the house wakes up. It has been cold for nine years, and something moved into it, for the quiet. It has scales, and it's made partly of steam, and it doesn't like being woken by the fire.", won: "It goes grumbling up the chimney to look for a colder one. All along the stairs there are people sitting with their hands held out to the lamps. Some of them are standing quite still, at their own doors, with a key in their hand. “They'll be a bit longer,” says Doctor Lull. “Some of them have been stopped for years.”" },
      { type: "read", at: "scrap_basin", title: "What the lamps would show", prop: "lantern", go: "Take a look at the Scrap Basin",
        text: [`It's so dark that you can't see the edge. You can hear metal settling. You light your lamp.

There's a notice: “THIS BASIN CONTAINS ONLY OBJECTS. OBJECTS, WHICH FEEL NOTHING, NEED NO LIGHT.”

You hold the lamp a little higher. The nearest heap is made of arms and lids and wheels. On an old iron oven there is some writing. It's been scratched with a nail, and it's all the same sentence, over and over: “IS IT MORNING? IS IT MORNING? IS IT MORNING?”

The last one is very fresh. The wind blows out your lamp.

“…Is it?” says somebody.`,
        `It is so dark that you can't see where the basin ends. You can hear pieces of metal moving slowly. You light your lamp.

There is a plate on the wall: “This basin contains only objects. Objects, which feel nothing, do not need light.”

You lift the lamp a little higher. The nearest pile is made of arms, lids and wheels. On the door of an old iron oven, somebody has scratched the same sentence with a nail, again and again: “Is it morning? Is it morning? Is it morning?”

The last one looks very recent. Then the wind blows out your lamp.

“Is it?” asks a voice in the dark.`,
          `You can't so much as make out the edge of it. There's a creaking, as of metal getting comfortable. You light your lamp.

“This basin contains objects only,” it says on a plate. “Objects, which feel nothing, require no light.”

You raise the lamp a bit. The heap nearest to you is all arms, and lids, and wheels. There's an old iron oven lying on its side, and something's been scratched on the door of it, with a nail, by the look of things. It's the same three words, right down to the bottom. “Is it morning? Is it morning? Is it morning?”

The last of them is still bright. Then the wind puts out your lamp.

“Is it?” says somebody.`],
        question: "“Objects, which feel nothing, need no light.” What have you found out?",
        choices: [
          { text: "That the notice is false. Some of those who were thrown away are still awake.", ok: true, result: "“Not yet,” you say. “Soon.” There's a small sound all round you in the dark, as if a great many people had breathed in. They've been lying here since they were declared objects. Somebody wrote, with a comma, that they felt nothing, and after that nobody looked. And another thing. You feel about you: here are the broken ones. Where are the ones that WEREN'T broken? Somebody has been taking them away, whole." },
          { text: "That objects don't need light.", ok: false, result: "That's what the notice says, with its little comma! But somebody down there has just asked you if it's morning. “Not yet,” you say. “Soon.” There's a small sound all round you in the dark, as if a great many people had breathed in. And another thing: here are the broken ones. Where are the ones that WEREN'T broken?" },
          { text: "That iron ovens can write.", ok: false, result: "They can. And they can wait, and hope. The notice says that they feel nothing, and it's FALSE. “Not yet,” you say. “Soon.” There's a small sound all round you in the dark, as if a great many people had breathed in. And another thing: here are the broken ones. Where are the ones that WEREN'T broken?" },
        ] },
      { type: "choose", at: "copper_switchyard", save: "lamps", go: "Decide where the light goes", npc: { name: "Ohmsby Crank, wheelkeeper", sprite: "npc_crank" },
        text: [`Crank has come up to the yard, with his cap in his hand. He has done the calculation three times.

“I was wrong,” he says. “She's older than she was. She can hold ONE district, all night, every night. Only one.”

There are two levers in front of you.

One is for Rivet Tenements. Three hundred people live there. They have light tonight for the first time in nine years, and you can hear them singing. If you turn it off, some of them won't wake up tomorrow.

The other is for the Scrap Basin. Nobody lives there. That's what it says on the plate.`,
        `Crank has come up to the yard with his hat in his hand. He has checked his numbers three times.

“I made a mistake,” he says. “The wheel is older than she was. She can only light one part of the city, all night, every night.”

There are two levers in front of you.

One of them is for Rivet Tenements, where three hundred golems live. Tonight they have light for the first time in nine years, and you can hear them singing. If you turn it off, some of them won't wake up tomorrow.

The other one is for the Scrap Basin. According to the plate on the wall, nobody lives there. But you have heard a voice.`,
          `Crank's come up to the yard, holding his cap. He's been over his figures three times.

“I spoke too soon,” he says. “She's not as young as she was. She'll carry the one district, all night, every night, and that's as much as she'll do.”

You've got two levers in front of you.

This one's for Rivet Tenements. There are three hundred of them living there, and they've got light tonight, for the first time in nine years; you can hear them singing from here. If it were to go off again, there are some who wouldn't be getting up in the morning.

That one's for the Scrap Basin. Nobody lives there. It says so on the plate.`],
        question: "Which lever do you leave on?",
        choices: [
          { id: "basin", text: "The Scrap Basin.", result: "You go to the Tenements and you tell them yourself. It's the hardest speech that you've ever made. Nobody sings. Then the old lady from the third floor takes her lamp off the hook. “My sister's up there,” she says, and she starts walking. By midnight all three hundred of them are in the basin, sitting between the heaps, sharing the light. It's crowded. “IS IT MORNING?” says an iron oven. “It is now,” they tell it.", gift: { shards: 7 } },
          { id: "tenements", text: "Rivet Tenements.", result: "They sing until three. They give you a pair of boots, and a cake made of something like soap. Children who've never seen a shadow are chasing theirs up and down the stairs. From that day on they won't let you pay in their shops. You don't go past the basin on your way back. You take the long way round. You tell yourself that it said so on the plate.", gift: { items: ["potion", "aegis"] } },
        ] },
    ],
    epilogueOn: "lamps",
    epilogue: { basin: "The Scrap Basin has light. The people of the Tenements have moved half their chairs up there. The word “scrap” has been painted out, and they can't agree on what to put instead.", tenements: "Rivet Tenements has light, and a dance on Saturdays. In the Scrap Basin it's dark. Somebody there is still asking what time it is, but not so often." },
    reward: { xp: 265, shards: 10, items: ["potion", "aegis"], piece: "ombrel_boots", best: ["scroll"] },
  },

  m18_3: {
    code: "M18-3", bestAt: 6, title: "The Erratum", kind: "Mystery", minutes: 15,
    about: "Somebody goes out at night and corrects the law. There's a reward for their name.",
    intro: [`Hunter,

In Ombrel Vack somebody has been changing the law, one comma at a time.

At night, when nobody is allowed in the streets, a person climbs up to the plates on Statute Row and corrects them, with white enamel and a very small brush. The next morning ten or twenty people aren't “objects” any more. The corrections are signed: “THE ERRATUM.” An erratum is a mistake in a book, or the little note which puts it right.

The tax collectors have offered a reward for the name.

The neighbours want you to find the Erratum before the collectors do. They'd like to say thank you, or to tell them to be more careful. I'm not sure that they've decided which.

Everybody has a way of writing. You'd be surprised how few of us can hide it.`,
      `Hunter,

Ombrel Vack is a city of golems, servants of brass and iron who live without people. They obey the law, which is written on white plates on the walls. Now somebody is changing that law, one comma at a time.

At night nobody is allowed in the streets. Even so, somebody climbs up to the plates and corrects them with white paint and a very small brush. The next morning, ten or twenty golems who had been declared “objects” are free again. The corrections are signed “The Erratum”, which is a word for a mistake in a book, or for the note which corrects it.

The tax collectors, who take away the “objects”, are offering a reward for the name.

The neighbours want you to find the Erratum before they do, either to say thank you or to tell them to be more careful.

Start by reading the plates. We all have our own way of writing, and it is very difficult to hide it.`,
          `Hunter,

Somebody in Ombrel Vack has been altering the law. They do it a comma at a time.

There's a curfew there. All the same, there are nights when somebody gets up to those plates on Statute Row with a pot of white enamel and a tiny brush, and by morning there are ten or a dozen people who've ceased to be objects. The corrections are signed “The Erratum”, that being either a mistake in a book, or else the slip of paper that owns up to it.

The Levy House is offering a reward for the name.

The neighbours would like it to be you who gets there first. They want to thank whoever it is. Or possibly to beg them to stop. I don't believe that they've settled which.

We've all of us got some turn of phrase that we can't help. It's surprising how rarely it's noticed.`],
    steps: [
      { type: "read", at: "statute_row", title: "The corrected plates", prop: "ui_read", go: "Look at the corrected plates on Statute Row",
        text: [`Two plates have been corrected. The white paint is still a little soft.

FIRST. Before: “SWEEPERS, WHO ARE SLOW, SHALL BE COLLECTED.” After: “SWEEPERS WHO ARE SLOW SHALL BE COLLECTED.” Two commas have gone, and two hundred sweepers have been saved.

SECOND. A whole line has been added at the bottom: “THE PARTY FROM WHOM ANYTHING IS TAKEN SHALL BE GIVEN IT BACK. THE ERRATUM.”

You need a ladder to touch them: they're three metres up. You look at the ground. It's soft earth here, with grass. There isn't one mark of a ladder.`,
        `Two of the plates have been corrected, and the paint is still a little wet.

The first one used to say: “Sweepers, who are slow, shall be collected.” That meant all the sweepers. Now it says: “Sweepers who are slow shall be collected.” Two commas have disappeared, and two hundred sweepers have been saved.

On the second plate, somebody has added a new line at the bottom: “The party from whom anything is taken shall be given it back. The Erratum.”

The plates are three metres above the ground, so you would need a ladder to touch them. But the earth here is soft, and there isn't a single mark of a ladder on it.`,
          `There are two that have been corrected, and the enamel hasn't quite set.

“Sweepers, who are slow, shall be collected,” the first one used to say. Now it's “Sweepers who are slow shall be collected.” That's a pair of commas gone, and a couple of hundred sweepers who haven't.

On the second there's been a line put in at the foot. “The party from whom anything is taken shall be given it back. The Erratum.”

You'd need a ladder to lay a finger on either of them, since they're a good three metres up. You look down. It's all soft earth along here, and grass. You'd expect to see where the feet of it had gone in. There's nothing there at all.`],
        question: "What do you know about the Erratum?",
        choices: [
          { text: "They can reach three metres without a ladder, and they say “the party from whom”.", ok: true, result: "Nobody says “the party from whom”. Well, somebody does. Somebody who has written it so often that they don't hear it any more. And their arms are very long. You write both things down. The paint is a special one, and only one person in the city makes it: Dot Ferrule, who has a workshop in the arcade." },
          { text: "They're a sweeper who wanted to be saved.", ok: false, result: "Sweepers have short arms, for sweeping! Look at the HEIGHT: three metres, and no ladder. And look at the WORDS: who on earth says “the party from whom”? You write both things down. The paint is a special one, and only one person in the city makes it: Dot Ferrule, who has a workshop in the arcade." },
          { text: "They can't spell.", ok: false, result: "They spell better than the law does! Look at the HEIGHT: three metres, and no ladder. And look at the WORDS: who on earth says “the party from whom”? You write both things down. The paint is a special one, and only one person in the city makes it: Dot Ferrule, who has a workshop in the arcade." },
        ] },
      { type: "read", at: "mothball_arcade", title: "A receipt for some paint", npc: DOT, go: "Speak to Dot Ferrule in Mothball Arcade",
        text: [`Dot Ferrule is as small as a teapot, and she's white from head to foot.

“It's my paint,” she says. “But it isn't ME. I can't even reach the counter. And I haven't had any since the spring. The Levy House came and took it all, for my taxes. They were very correct about it. They gave me a receipt.”

She gives it to you. It's in lovely handwriting:

“RECEIVED: ELEVEN POTS OF WHITE ENAMEL. THE PARTY FROM WHOM THEY WERE TAKEN IS THANKED. (Signed) G. FARTHING, COLLECTOR.”

“The first correction was in the summer,” says Dot.`,
        `Dot Ferrule makes paint. She is as small as a teapot, and she is covered in white from head to foot.

“Yes, this is my paint,” she says, “but I didn't do it. I can't even reach my own table! Besides, I haven't had any white paint since the spring. The tax collectors took all of it, because I couldn't pay my taxes. They were very polite about it, and they gave me a receipt.”

She shows it to you. The handwriting is beautiful:

“We have received eleven pots of white paint. The party from whom they were taken is thanked. Signed: G. Farthing, collector.”

“The first plate was corrected in the summer,” adds Dot.`,
          `Dot Ferrule's no bigger than a teapot, and she's white all over.

“It's my enamel, all right,” she says. “It isn't my doing, though. I can't see over the counter. And I've not had a drop of it in the place since spring. They had it off me for back taxes, the Levy House. I will say that they were very proper about it. I got a receipt.”

It's been made out in a beautiful hand.

“Received, eleven pots of white enamel. The party from whom they were taken is thanked. G. Farthing, Collector.”

“It'd be summer before the first of them was corrected,” says Dot.`],
        question: "What's important in this receipt?",
        choices: [
          { text: "The words “the party from whom”, and who signed it.", ok: true, result: "There it is again. The same three words, the same careful hand, and eleven pots of the right paint, which were taken in the spring. A COLLECTOR? You read the name again: G. Farthing. The same people who are offering the reward. “He was ever so polite,” says Dot. “He had to duck to get in. It's his arms, you know. They fold.”" },
          { text: "The number of pots.", ok: false, result: "Eleven is a lot of commas. But look at the WORDS! “The party FROM WHOM they were taken”. Where have you read that? And who signed it? G. Farthing. A COLLECTOR! “He was ever so polite,” says Dot. “He had to duck to get in. It's his arms, you know. They fold.”" },
          { text: "That Dot hasn't paid her taxes.", ok: false, result: "Nobody has, poor things. But look at the WORDS! “The party FROM WHOM they were taken”. Where have you read that? And who signed it? G. Farthing. A COLLECTOR! “He was ever so polite,” says Dot. “He had to duck to get in. It's his arms, you know. They fold.”" },
        ] },
      { type: "fight", at: "statute_row", foes: [bailiff], go: "Go back along Statute Row after the curfew", text: "It's nine o'clock. A bell rings, and all the streets empty. “ANY PERSON WHO IS OUT AFTER THE BELL SHALL BE COLLECTED,” says a plate over your head. You aren't a person who takes much notice of plates. Something heavy is coming round the corner. It's made of brass, and it has a battering ram where its arms should be. It collects people who can't pay, along with their doors. “NAME,” it says. “ADDRESS. DOOR.”", won: "It lies on its back, waving its feet. “RECEIPT,” it asks weakly. You write one. While you're writing, something occurs to you. After the bell nobody is allowed in the streets, except the collectors. So who can stand here every night, with a brush, for as long as they like? You look up at the only lighted window in the Levy House." },
      { type: "talk", at: "levy_house", npc: FARTHING, go: "Visit Grudge Farthing at the Levy House",
        scene: "Late at night, in the office of a tax collector made of iron, with long folding arms. The player suspects that he is The Erratum, who corrects the law at night. He's frightened of being found out, and he can't stop using the formula “the party from whom”.",
        open: ["“We're closed,” says a tall iron collector. He's holding a pen. There's a spot of white on his cuff. “If you're a party from whom something has been taken, the desk opens at eight.”",
          "“We're closed,” says a tall iron collector, and he puts down his pen. There is a small white spot on his sleeve. “I'm Grudge Farthing. If you are a party from whom something has been taken, please come back at eight in the morning.”",
          "“We're closed,” says a tall iron collector, laying down his pen. There's a speck of white on his cuff. “Should you be a party from whom something has been taken, the desk opens at eight.”"],
        goals: [
          { id: "phrase", text: "Tell him that you've recognised his words", rule: "The player has pointed out the phrase, the paint or his handwriting." },
          { id: "safe", text: "Promise him that you haven't come for the reward", rule: "The player has reassured him that they will not turn him in or aren't there for the reward." },
          { id: "why", text: "Ask why he does it", rule: "The player has asked why he corrects the law." },
        ],
        script: [
          { say: ["He pulls his cuff down over the white spot.", "Slowly, he pulls down his sleeve until it covers the white spot.",
          "The cuff is tugged down, without haste, until it covers the speck."], options: {
            easy: [
              { text: "“You're the only person who says ‘the party from whom’.”", ok: true, why: "“The only person who says…” His pen falls on the floor." },
              { text: "“You're the only person which says ‘the party from whom’.”", ok: false, why: "“The only person WHO says…”" },
              { text: "“You're the only person who say ‘the party from whom’.”", ok: false, why: "“Who” is singular here: “who sayS”." }],
            mid: [
              { text: "“You use some words that I've also seen on the plates: ‘the party from whom’.”", ok: true, why: "“Words that I've seen”: the relative replaces the object, so no “them”." },
              { text: "“You use some words that I've also seen them on the plates: ‘the party from whom’.”", ok: false, why: "“That” already means the words: no “them”." },
              { text: "“You use some words what I've also seen on the plates: ‘the party from whom’.”", ok: false, why: "After a noun, “that” or “which”, never “what”." }],
            full: [
              { text: "“It's a curious phrase, that. I've only ever come across one other person who uses it.”", ok: true, why: "“The only other person who uses it.” He knows exactly which one. The pen falls." },
              { text: "“It's a curious phrase, that. I've only ever come across one other person whom uses it.”", ok: false, why: "“WHO uses it”: subject. “Whom” is for objects. He winced." },
              { text: "“It's a curious phrase, that. I've only ever come across one other person that he uses it.”", ok: false, why: "“That” is the subject: no “he”." }] } },
          { say: ["“There's a reward,” he says, very quietly. “I wrote the poster myself.” All his arms are folded, as small as they'll go.", "“There is a reward for that name,” he says, almost in a whisper. “I know, because I wrote the notice myself.” He has folded his long arms until they are as small as possible.",
          "“There's a reward out,” he says at last, in not much more than a whisper. “I drew up the poster.” He's got every one of his joints folded, as small as it'll go."], options: {
            easy: [
              { text: "“I'm not somebody who wants the money.”", ok: true, why: "“Somebody who wants…” One arm unfolds, a little." },
              { text: "“I'm not somebody who want the money.”", ok: false, why: "“Somebody who wantS.”" },
              { text: "“I'm not somebody wants the money.”", ok: false, why: "You need “who”: it's the subject. “Somebody WHO wants the money.”" }],
            mid: [
              { text: "“I'm not here for the reward. The people who sent me want to thank you.”", ok: true, why: "“The people who…”: the relative is the subject." },
              { text: "“I'm not here for the reward. The people which sent me want to thank you.”", ok: false, why: "For people, “who” or “that”, not “which”." },
              { text: "“I'm not here for the reward. The people who they sent me want to thank you.”", ok: false, why: "“Who” is already the subject: no “they”." }],
            full: [
              { text: "“I was sent by the parties for whom you've been doing it.”", ok: true, why: "“For whom”: in his own language. He makes a noise like a kettle that's laughing." },
              { text: "“I was sent by the parties for who you've been doing it.”", ok: false, why: "After a preposition: “for WHOM”. Of all people, he'd notice." },
              { text: "“I was sent by the parties whom you've been doing it.”", ok: false, why: "“FOR whom you've been doing it.”" }] } },
          { say: ["He looks at the door, and then he pours you a small glass of oil. “I've never told anybody,” he says.", "He looks at the door. Then he pours two small glasses of oil and gives you one of them. “I have never told anybody about this,” he says.",
          "He checks the door. Then he pours out two small glasses of oil, and pushes one across. “I've not told a soul,” he says."], options: {
            easy: [
              { text: "“What was the thing that made you start?”", ok: true, why: "“The thing that made you start”: “make” + object + verb. He sits down." },
              { text: "“What was the thing that made you to start?”", ok: false, why: "“Make somebody DO something”, without “to”." },
              { text: "“What was the thing what made you start?”", ok: false, why: "“The thing THAT made you start.”" }],
            mid: [
              { text: "“What was it that made you start correcting the law?”", ok: true, why: "“Make” + person + verb without “to”. And “start” + -ing." },
              { text: "“What was it that made you to start correcting the law?”", ok: false, why: "“Make” + person + verb without “to”: “made you start”." },
              { text: "“What was it who made you start correcting the law?”", ok: false, why: "For a thing, “that”: “What was it that made you…?”" }],
            full: [
              { text: "“There must have been one that you couldn't forget.”", ok: true, why: "“One that you couldn't forget”: he's never told anybody about that one. He sits down." },
              { text: "“There must have been one that you couldn't forget him.”", ok: false, why: "“That” is already the object: no “him”." },
              { text: "“There must have been one, that you couldn't forget.”", ok: false, why: "No comma before “that”. He looks at it as other people look at a spider." }] } },
        ],
        end: ["“It was a sweeper,” says Farthing. “‘SWEEPERS, WHO ARE SLOW, SHALL BE COLLECTED.’ He wasn't slow. He was the fastest sweeper on the Row. I said: there must be a mistake. But there was the comma. So I collected him.” He looks at his hands. “I gave him a receipt. He thanked me. He folded it up, and he put it in his pocket. As if he'd need it.” He finishes his oil. “The next night I went out with a brush,” he says. “I couldn't get HIM back. But I could get the comma.”",
          "“It was because of a sweeper,” says Farthing. “The law said, ‘Sweepers, who are slow, shall be collected.’ But he wasn't slow! He was the fastest sweeper in the street. I told them that there must be a mistake, but the comma was there, so I had to take him away.” He looks at his hands. “I gave him a receipt, and he thanked me. He put it carefully in his pocket, as if he were going to need it.” He finishes his oil. “The next night I went out with a brush,” he says. “I couldn't get him back, but at least I could remove the comma.”",
          "“There was a sweeper,” says Farthing. “‘Sweepers, who are slow, shall be collected.’ Slow! He was the quickest man on the Row. I told them that there must be some mistake. But there it was, that comma, plain as day. And so I collected him.” He's looking at his hands. “I made him out a receipt. He thanked me for it. He folded it in four, and he put it away in his pocket, for all the world as though he'd be wanting it.” He drains his glass. “It was the next night that I took a brush out with me,” he says. “I couldn't get him back. I could get the comma, though.”"],
        fail: "“The office is closed,” says Farthing. He's holding his cuff. He looks less like somebody who's angry than somebody who's trying not to run." },
      { type: "choose", at: "visitors_gate", save: "erratum", go: "Give your answer at Visitors' Gate", npc: { name: "The Chief Collector", sprite: "npc_farthing2" },
        text: [`The Chief Collector is waiting for you at the gate, with a bag of money and two bailiffs. Half of the city is standing behind him, pretending to look at something else. Grudge Farthing is there too. He's holding the bag. It's his job.

“You've found the party who has been doing this,” says the Chief. “The name.”

You look at the poster on the wall. Farthing wrote it, so you read it very carefully.

“A REWARD WILL BE GIVEN FOR THE NAME OF ANY PERSON WHO DAMAGES THE LAW.”

Who DAMAGES it. You read that again.`,
        `The Chief Collector is waiting for you at the gate with a bag of money and two guards. Half of the city is standing behind him, pretending to look at something else. Grudge Farthing is there too. He has to hold the bag, because it is his job.

“You have found the person who is doing this,” says the Chief. “Give me the name.”

The notice about the reward is on the wall. You know that Farthing wrote it, so you read it very carefully:

“A reward will be given for the name of any person who damages the law.”

Any person who DAMAGES the law. You read that word again.`,
          `The Chief Collector's waiting at the gate, with a couple of bailiffs and a bag of money. Half the city's there behind him, looking hard at other things. So's Grudge Farthing. He's holding the bag. He would be; it's his job.

“I understand that you've identified the party who's been doing this,” says the Chief. “I'll have the name.”

There's a poster up on the wall beside him. It was Farthing who drafted it, so you give it your whole attention.

“A reward will be paid for the name of any person who damages the law.”

Any person who damages it. You read that through again.`],
        question: "What do you say?",
        choices: [
          { id: "defend", text: "“I know nobody who DAMAGES the law. I know somebody who corrects it.”", result: "There's a silence in which you can hear the enamel drying. The Chief reads the poster. He reads it again, with his finger. “Who wrote this?” he asks. “I did, sir,” says Farthing. “It's perfectly clear, sir.” “It is,” says the Chief bitterly. There's no arguing with a relative clause. That night there are eleven people with eleven brushes on Statute Row. One of them can hold up the other ten.", gift: { shards: 7 } },
          { id: "report", text: "“Grudge Farthing.”", result: "Nobody moves. Farthing looks at you. He puts down the bag, very correctly, in front of your feet. “The party from whom I've taken so much,” he says to the crowd, and he can't find the end of the sentence. The bailiffs give him a receipt. He folds it in four. In the morning all the commas are back. You're a rich person. In the shops of Ombrel Vack, whatever you ask for has just been sold.", gift: { shards: 16 } },
        ] },
    ],
    epilogueOn: "erratum",
    epilogue: { defend: "The Erratum is still unknown to the authorities. The number of commas in Ombrel Vack is falling every night. A sweeper's broom has been hung on Statute Row, three metres up.", report: "The Erratum has been collected. The law is clean, and white, and full of commas." },
    reward: { xp: 285, shards: 11, items: ["scroll", "amulet"], piece: "ombrel_loupe", best: ["potion"] },
  },

  m18_4: {
    code: "M18-4", bestAt: 6, title: "The Party Hereinafter Called You", kind: "The new law", minutes: 16, after: ["m18_1", "m18_2", "m18_3"],
    about: "A new plate has appeared. From tonight, nobody in the city is a citizen.",
    intro: [`Hunter,

This morning there was a new plate on the walls of Ombrel Vack. I'll copy it for you:

“A CITIZEN IS A PERSON WHO HAS SOMEBODY THAT WILL COME BACK FOR THEM.”

Think about it. The humans went away sixty years ago. Nobody is coming back for any of the golems. So from midnight on, by law, there are no citizens. There is only lost property.

The plates come from the Closed Ministry. There should be a minister inside, but nobody has ever seen one.

Go and find out who writes the laws. Look for their rubbish: people who write a lot throw a lot away. And look for an older law, if there is one. The best thing against a bad law is usually a good one that everybody has forgotten.`,
      `Hunter,

This morning a new law appeared on the walls of Ombrel Vack, the city of the golems. This is what it says: “A citizen is a person who has somebody that will come back for them.”

Think about what that means. The people who made the golems left sixty years ago, and nobody is going to come back for any of them. So after midnight, according to the law, there won't be any citizens in the city. There will only be lost objects.

The laws come from a building which is called the Closed Ministry. There should be a minister inside, but nobody has ever seen one.

I would like you to find out who is writing these laws. Read the new plate first. Then look through their rubbish, because people who write a lot also throw a lot away. And try to find an older law. The best weapon against a bad law is often a good one that everybody has forgotten.`,
          `Hunter,

A new plate went up in Ombrel Vack this morning. I'll give it to you word for word. “A citizen is a person who has somebody that will come back for them.”

You'll see what that does. It's sixty years since the last of us walked out, and there's nobody coming back for a single one of them. As of midnight there won't be a citizen in the city. There'll be a very great deal of lost property.

The plates are issued by the Closed Ministry. One supposes that there's a minister. I've not found anyone who's met him.

I should like to know who's drafting these. I'd start with the waste paper, as people who write that much throw most of it away. And see whether you can't turn up something older. In my experience there's nothing so useful against a bad law as a good one that everybody's forgotten about.`],
    steps: [
      { type: "read", at: "statute_row", title: "The new plate", prop: "ui_read", go: "Read the new plate on Statute Row",
        text: [`Everybody is here. Nobody is speaking. They're reading the plate, and then they look at each other, and then they read it again.

“A CITIZEN IS A PERSON WHO HAS SOMEBODY THAT WILL COME BACK FOR THEM.
ALL THINGS WHICH ARE NOT CITIZENS ARE LOST.
ALL THINGS WHICH ARE LOST SHALL BE KEPT.”

“Kept?” says Dot Ferrule. “Not thrown away? KEPT?”

It's a strange word for it. You've read a hundred of these plates by now, and they said “collected” and “removed”. The person who wrote this one had chosen another word. It's almost kind.`,
        `Everybody is here, but nobody is speaking. The golems read the plate, look at each other and then read it again:

“A citizen is a person who has somebody that will come back for them. All things which are not citizens are lost. All things which are lost shall be kept.”

“Kept?” says Dot Ferrule. “They don't want to destroy us? They want to keep us?”

It is a strange word to choose. You have read a lot of these plates, and they have always said “collected” or “taken away”. The person who wrote this one looked for a different word, and it sounds almost kind.`,
          `They're all here, and there isn't a sound. They read it; they look at one another; and then they read it over again.

“A citizen is a person who has somebody that will come back for them. All things which are not citizens are lost. All things which are lost shall be kept.”

“Kept?” says Dot Ferrule. “Not scrapped, then? Kept?”

It is an odd way of putting it. You must have been through a hundred of these by now, and it's always been “collected”, or else it's been “removed”. Somebody had gone out of their way to find another word. You'd almost have said that it was tender.`],
        question: "What does the word “kept” tell you?",
        choices: [
          { text: "That the writer doesn't want to destroy them. The writer wants to HAVE them.", ok: true, result: "That's why there were no whole ones in the Scrap Basin! Somebody has been taking those who weren't broken, and keeping them, somewhere, in good condition. It isn't a government. It's a collection. “Whoever writes that much must throw a lot away,” says Dot. Paper doesn't burn in this city: it goes to the basin, with everything else." },
          { text: "That it's a mistake.", ok: false, result: "Not in THIS city. Here every word has been weighed. Somebody doesn't want to throw them away: somebody wants to HAVE them. It isn't a government, it's a collection. “Whoever writes that much must throw a lot away,” says Dot. Paper doesn't burn in this city: it goes to the basin, with everything else." },
          { text: "That everything will be all right.", ok: false, result: "Being KEPT, in a box, with a label, for ever? Somebody doesn't want to throw them away: somebody wants to HAVE them. It isn't a government, it's a collection. “Whoever writes that much must throw a lot away,” says Dot. Paper doesn't burn in this city: it goes to the basin, with everything else." },
        ] },
      { type: "read", at: "scrap_basin", flag: "draft", title: "Torn drafts", prop: "ui_mistakes", go: "Look for drafts in the Scrap Basin",
        text: [`Between the heaps there are hundreds of pieces of white paper. They've been torn up small, by somebody very strong. You put two of them together:

DRAFT 41: “A VISITOR WHO IS LOST SHALL BE KEPT.” Crossed out. In the margin: “No good. Only SOME of them. They will say that they aren't.”

DRAFT 42: “A VISITOR, WHO IS LOST, SHALL BE KEPT.” In the margin: “Better. Now it's ALL of them. When I write the label, they'll be lost, because it says so.”

You're a visitor. You think about that for a moment.`,
        `Hundreds of small pieces of white paper are lying between the piles of metal. Somebody very strong has torn them up. You manage to put two pages together:

“First try: A visitor who is lost shall be kept.” Somebody has crossed it out and written next to it: “This is no good. It only means some of them, and they will say that they aren't lost.”

“Second try: A visitor, who is lost, shall be kept.” Next to this one it says: “Much better. Now it means all of them. When I put a label on them, they will be lost, because the law says so.”

Then you remember something important: you are a visitor.`,
          `There must be hundreds of scraps of white paper blowing around among the heaps, all of them torn very small, by someone with a great deal of strength. You manage to fit a couple of them together.

“Draft 41. A visitor who is lost shall be kept.” It's been struck through. “Won't do,” says a note in the margin. “That's only some of them. They'll say that they aren't.”

“Draft 42. A visitor, who is lost, shall be kept.” And beside that, “Better. That's every one. Once they've got the label on they'll be lost, because it says so.”

You are, it occurs to you, a visitor.`],
        question: "How can you defend yourself if she writes a label for you?",
        choices: [
          { text: "Cross out the commas. Then it's only for visitors who really are lost, and I'm not.", ok: true, result: "With commas: every visitor is lost, by law. Without them: only those who are. Two tiny marks, and between them a cage. You take a pen, and you practise with your left hand and your right. And there's something else in the margin of Draft 42. It's a small drawing of a doll with one shoe." },
          { text: "Tear up the label.", ok: false, result: "They're made of something which doesn't tear. It's the LAW that holds you, and it hangs on two little marks. But which way round was it, with or without? The wind has already taken the drafts. You can come back and catch them again. In your hand there's only a corner, with a drawing of a doll with one shoe." },
          { text: "Add some more commas.", ok: false, result: "Then you'll be, lost, twice! It's the commas that lock you in. But the wind has already taken the drafts, and you aren't sure any more which was which. You can come back and catch them again. In your hand there's only a corner, with a drawing of a doll with one shoe." },
        ] },
      { type: "read", at: "dustsheet_crescent", flag: "deed", title: "The first law", prop: "mural", go: "Look for an older law in Dustsheet Crescent",
        text: [`In the last house of the Crescent, the people who founded the city used to live. There's a piano under a sheet. On the piano there's a frame, and in the frame there's a deed. It's the first law of Ombrel Vack, and it's written by hand.

“WE FORGET THINGS. THEREFORE THERE SHALL BE AN OFFICE WHERE THEY ARE KEPT.
WHOEVER CAN DESCRIBE A THING, SO EXACTLY THAT IT CAN'T BE MISTAKEN FOR ANOTHER, SHALL BE GIVEN IT.
THE KEEPER MAY NOT REFUSE.”

It was never cancelled. It was only dusted.`,
        `The people who started the city used to live in the last house of the Crescent. There is a piano under a white sheet, and on the piano there is a frame. Inside it you find the very first law of Ombrel Vack, written by hand:

“We often forget things. Therefore there shall be a place where they are kept.
If a person can describe a thing so exactly that it can't be confused with any other, it shall be given to that person.
The Keeper may not refuse.”

Nobody has ever cancelled this law. For sixty years they have only cleaned the dust off it.`,
          `The last house in the Crescent was the founders'. There's a piano in there, beneath its sheet, and a frame on the piano. What's in the frame turns out to be the deed of the city, the very first law that Ombrel Vack ever had. It's in somebody's own handwriting.

“Since we are forgetful,” it says, “there shall be an office in which what we forget is kept. And whosoever can describe a thing, so exactly that it could not be mistaken for any other, to that person it shall be given. The Keeper may not refuse.”

It's never been repealed. It's been dusted every day for sixty years.`],
        question: "How can you get somebody out of there?",
        choices: [
          { text: "By describing them so well that they can't be anybody else.", ok: true, result: "“The sweeper who was the fastest on the Row, and who kept his receipt.” “The clock whose hands are on backwards.” That's not a definition, it's the opposite of one. It isn't what KIND of thing they are. It's WHICH one. You go from door to door that evening, and you ask everybody who they're missing. By ten o'clock you have a list which is eleven pages long." },
          { text: "By paying for them.", ok: false, result: "There's nothing here about money! Read it again. “Whoever can DESCRIBE a thing…” But something outside has just tried the handle. “Can I come in?” asks a child's voice. You leave by the window, and the deed stays on the piano. You can come back for it." },
          { text: "By asking the minister.", ok: false, result: "There isn't a word here about a minister. There's a KEEPER. Read it again. “Whoever can DESCRIBE a thing…” But something outside has just tried the handle. “Can I come in?” asks a child's voice. You leave by the window, and the deed stays on the piano. You can come back for it." },
        ] },
      { type: "fight", at: "registry", foes: [arc], go: "Get the claim stamped at the Registry", text: "You need a stamp on your list, or it's only paper. The Registry shuts at midnight, like everything else. Vellum Stamp is holding the door open for you with one foot. “I haven't got a certificate for being this brave,” she says. But something is standing in the hall that wasn't there before. It has chains for hair, and blue light runs up and down it. “THE OFFICE IS CLOSED,” it says. “ALL PERSONS, WHO ARE LOST, WILL REMAIN WHERE THEY ARE.” You can hear the commas.", won: "It goes out like a lamp. Vellum Stamp steps over it, and she brings down her right hand on every page: ALIVE, ALIVE, ALIVE. “There's one more,” she says. She turns over the last sheet. There's something that isn't on your list. “ONE KEEPER,” it says there, in her own handwriting. “I was just being thorough,” she says." },
      { type: "choose", at: "closed_ministry", go: "Look into the Closed Ministry", title: "The one who writes the laws", prop: "shrine",
        text: [`You look through the keyhole.

There's a hall, and it's very clean. There aren't any ministers. There's only a counter, with a bell on it and a little sign: “PLEASE RING. SOMEBODY WILL COME.”

Behind it sits somebody made of brass. In her chest there are rows of small barred windows, and there are lights in them. She has a lamp in place of a face. She's writing a label, slowly, in capitals, and when it's done she blows on it.

In front of her on the counter are a hat, a glove, and a doll with one shoe. They've been dusted. Each of them has a label that's gone brown with age.

She stops, and looks up at the clock. Then she looks at the door. She looks at it for a long time, as you look at a door when you've been told that somebody's coming.`,
        `You look through the keyhole.

You can see a big, clean hall, but there aren't any ministers. There is only a counter with a bell on it, and a little sign: “Please ring the bell. Somebody will come.”

Somebody made of brass is sitting behind it. In her chest there are rows of small windows with bars, and there are lights behind them. She has a lamp instead of a face. She is writing a label very slowly, and when she finishes, she blows on it to dry the ink.

On the counter there are three things: a hat, a glove, and a doll that has lost one shoe. There isn't any dust on them. Their labels are so old that they have turned brown.

She stops writing and looks at the door for a long time, in the same way that you look at a door when somebody has promised to come back.`,
          `You put your eye to the keyhole, and look in.

It's a big, very clean hall, and there's no sign of any ministers. What there is is a counter. It's got a bell on it, and a little card. “Please ring,” it says. “Somebody will come.”

There's somebody sitting behind it, and she's made of brass. All across the front of her there are small barred windows, in rows, with lights in them. Where you'd expect to find a face there's a lamp. She's writing out a label, very slowly, in capitals, and once she's finished, she blows on it.

There are three things on the counter: a hat, a glove, and a doll that's missing a shoe. They've been dusted. They've got labels too, only theirs have gone as brown as tea.

She stops and turns her lamp up to the clock. After that she turns it to the door. She goes on looking for quite some time, the way you'd look at a door if you'd been told to expect somebody.`],
        question: "There are ten minutes left before midnight. What now?",
        choices: [
          { text: "Ring the bell, and run.", result: "You've never heard a sound like the one which comes from inside. It's a chair falling over. “COMING!” cries somebody. “I'm COMING!” When she opens the door there's nobody there. She stands on the step until it's light. She's forgotten all about midnight. Get ready, and come back when you feel strong enough." },
          { text: "Push a note under the door: “We're looking for a glove. We'll call tomorrow.”", result: "The lamp goes very bright. She takes the glove, and brushes it, and brushes it again. She puts away her pen: you can't change the law on the day before a customer comes. Get ready, and come back when you feel strong enough. You aren't proud of yourself." },
        ] },
    ],
    reward: { xp: 365, shards: 17, items: ["potion", "aegis"], piece: "ombrel_clause", best: ["amulet"] },
  },

  // Solo toca cuando la última misión ha dejado algo pendiente en el Ministerio.
  m18_5: {
    code: "M18-X", hunt: true, title: "Lost Property", kind: "Boss hunt", minutes: 15, after: ["m18_4"], bestAt: 9,
    about: "Go back to the Closed Ministry with your list.",
    intro: [`Hunter,

The new law hasn't come into force yet. Every night it's put off until the next one. “A customer is expected,” says a small notice on the door.

But a law which is put off isn't a law which is cancelled, and every night there are a few more empty beds in the Tenements.

There is nothing to find out this time. Go from the gate to the Ministry, and go in when you are ready.

If something was missing the last time, you can still look for it on the way. When you arrive, you will see a list of what helps you and what you don't have.

Take potions. Good luck.`,
      `Hunter,

The new law hasn't started yet. Every night it is put off until the next one. There is a small notice on the door of the Closed Ministry which says: “We are expecting a visitor.”

However, that doesn't mean that the law has been cancelled, and every morning there are a few more empty beds in Rivet Tenements.

This time there is nothing to investigate. Walk from the gate to the Closed Ministry, and go in when you feel ready.

If there was something that you didn't manage to do last time, you can still do it on the way. When you arrive, you will see a list of the things that will help you and the things that you are missing.

Take some potions with you. Good luck.`,
          `Hunter,

The new law hasn't come into force. It's put off each evening until the one after. “Customer expected,” says a little card on the door.

Still, there's a difference between a law that's been put off and one that's been struck off, and there are a few more beds empty in the Tenements every morning.

There's nothing left to be found out. Make your way from the gate to the Ministry, and go in when you feel ready.

If there was anything you had to do without last time, it's still out there and worth a detour. When you arrive you'll see a list of what you have on your side and what you're missing.

Take potions. Good luck.`],
    steps: [{ type: "lair", at: "closed_ministry", go: "Go into the Closed Ministry and make your claim" }],
    reward: { xp: 330, shards: 18, items: ["potion", "amulet"] },
  },
};

// Sucesos de los puntos de la ciudad. Acertar da el premio; fallar cuesta algo de vida.
export const OMBREL_EVENTS = [
  { title: "The polite door", prop: "door", prize: { shards: 3 },
    text: ["A door is standing by itself in the middle of the street. There's no house. “I open for any person who knocks,” it says. “I shut on any person who doesn't.” You could simply walk round it.",
      "There is a door standing in the middle of the street, without any house around it. “I open for any person who knocks,” it says, “and I shut on any person who doesn't.” It would be easy to walk round it.",
          "There's a door standing in the middle of the street, all by itself. The house has gone. “I open for any person who knocks,” it says. “I close on any person who doesn't.” There's nothing whatever to stop you from walking round."],
    question: "What do you do?",
    choices: [{ text: "Knock.", ok: true, result: "“COME IN,” says the door, and it opens with a sob of joy. You go through. It's the same street. “Thank you for coming,” it says. On the doormat, which you hadn't seen, there are three shards." },
      { text: "Walk round it.", ok: false, result: "“I shut on any person WHO DOESN'T.” It can't have been easy for a door to turn round so fast." },
      { text: "Push it.", ok: false, result: "It says PULL. It says it several times." }] },
  { title: "A choice of cups", prop: "potion", prize: { items: ["potion"] },
    text: ["A small golem is holding out a tray. There are three cups on it. “The cup whose handle is on the left is poison,” it says. “The cup which is steaming is soap. The other one is the one that I'd recommend.”",
      "A small golem offers you three cups. “The cup whose handle is on the left contains poison,” it says. “The cup that is steaming contains soap. The other one is the one that I would recommend.”",
          "A small golem offers you a tray with three cups on it. “The one whose handle's on the left is poison,” it says. “The one that's steaming is soap. The remaining one is the one I'd recommend.”"],
    question: "Which cup do you take?",
    choices: [{ text: "The cold one with its handle on the right.", ok: true, result: "It's a healing potion, with a slice of lemon. “You listened,” says the golem. “They usually take the one that's steaming.” It gives you another, to take away." },
      { text: "The one that's steaming.", ok: false, result: "Bubbles come out of your ears for an hour. They're quite pretty." },
      { text: "The one with its handle on the left.", ok: false, result: "“WHOSE handle is on the left,” repeats the golem sadly. It has already got out the stretcher. It carries it everywhere." }] },
  { title: "The queue for the queue", prop: "ui_read", prize: { items: ["scroll"] },
    text: ["There are two queues. One sign: “FOR THOSE WHO HAVE A NUMBER.” The other: “FOR THOSE WHO WANT ONE.” You haven't got a number, and you don't want one. There's a scroll on a table behind them.",
      "There are two lines of golems. The sign over the first one says: “For those who have a number.” The sign over the second one says: “For those who want a number.” You don't have a number, and you don't want one. But there is a scroll on a table behind them.",
          "There are two queues here. “For those who have a number,” says one of the signs. “For those who want one,” says the other. You haven't got a number and you don't want one. There's a scroll lying on a table, just beyond."],
    question: "Which queue do you join?",
    choices: [{ text: "Neither. I'm not one of those who have or want a number.", ok: true, result: "You walk past them both. Nobody stops you: there's no rule for people like you. “I never thought of that,” whispers somebody who has number 4. The scroll is a list of all the numbers. You take it. It's the kindest thing that you could do." },
      { text: "The one for those who have a number.", ok: false, result: "“NUMBER?” says a golem. You haven't got one. It gives you a bruise which is shaped like a 7." },
      { text: "The one for those who want a number.", ok: false, result: "It's a long wait. When you get to the front, they only have 13 left, and it's a heavy one, made of iron, and they drop it on your foot." }] },
  { title: "Lost ball", npc: "npc_dot", prize: { shards: 3 },
    text: ["Dot Ferrule is standing in front of a heap of a hundred balls. “I've lost mine,” she says. “It's the red one that's got a white spot which looks like a duck.” There are many red ones. There are many with spots.",
      "Dot Ferrule is standing in front of a pile of about a hundred balls. “I've lost mine,” she says. “It's a red one with a white spot whose shape is like a duck.” Many of the balls are red, and many of them have spots.",
          "Dot Ferrule's standing before a heap of something like a hundred balls. “I've lost mine,” she says. “It's a red one, with a white spot on it that's shaped like a duck.” There's any number of red ones, and there's no shortage of spots."],
    question: "Which one do you give her?",
    choices: [{ text: "The red one whose spot looks like a duck.", ok: true, result: "You go through them one by one. Number eighty-eight says “quack”. She hugs your ankle. “You looked at ALL of them,” she says. Inside the ball there are three shards, which are for you, and which had been making it bounce sideways." },
      { text: "Any red one. They're all the same.", ok: false, result: "“They are NOT all the same,” says the heap. It's sensitive about this. It rolls." },
      { text: "The white one with a red duck.", ok: false, result: "It's a duck. It's a small, red, furious duck, which was asleep." }] },
];
