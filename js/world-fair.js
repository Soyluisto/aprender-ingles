// Zona 8: The Fair of Hollow Penny (sin DOM). El formato está explicado en world-data.js.
// Un texto puede ser una frase o dos versiones: [fácil (A1-B1), completa (B2-C2)]. Las opciones escritas de las charlas también: { easy, full }.

const TOBIN = {
  name: "Tobin Ash, carpenter", sprite: "npc_tobin",
  persona: "A carpenter from a village near the fair. Embarrassed, polite, very cold. Three nights ago he bet the front door of his house on a game of rings and lost it. His wife and two children sleep with their coats on. He signed a paper before he played. The paper said that if he lost, the fair would keep his stake until somebody won three games in a row and claimed it. He didn't read the small letters at the bottom: if you can carry it, you can keep it. The three games are the rings in Losers' Row, the Honest Scale and cards in Caravan Row. He answers exactly what he is asked.",
};
const MERCER = {
  name: "Mercer Pledge, of Pledge & Daughters", sprite: "npc_mercer",
  persona: "He keeps every contract of the fair in his wagon. Tiny glasses, perfect manners, loves the law more than money, but loves money too. He asks 9 rune shards to let anybody look at Zella Sparrow's contract. By his own rules a contract must be shown for free to a friend of the artist, reading only one line costs less than reading all of it, and copies are cheaper than originals. He lowers the price for a real reason, a clear conditional offer (if you…, I'll…), or a customer who is ready to leave. He never gives it away for free.",
};
const ZELLA = {
  name: "Zella Sparrow, on the wire", sprite: "npc_zella",
  persona: "A tightrope walker who has been up on the wire for nine years. She sleeps, eats and knits up there. Funny, practical, tired. Her contract says that she must stay on the wire as long as the fair is open, unless something that she can't remember happens; the letters are too small to read from up there. If she steps down without permission, her whole family will owe the fair. In the old days there was a big net under the wire. One day they took it away to wash it, and it never came back. She answers exactly what she is asked, and she has to shout.",
};
const OSSERY = {
  name: "Ossery Vane, illusionist", sprite: "npc_ossery",
  persona: "The magician of the Big Top, in charge of the costumes too. Proud, theatrical and offended, because everybody thinks she makes the audience disappear. She doesn't: during every blackout she was in the middle of the stage holding a rabbit, with four hundred people watching. Every night some costumes are missing: last night six clown noses and six coats, and six people left their seats. The costumes come back in the morning with sand and old grease, found only under the Stopped Carousel. The lamps go out a minute before the last bell. She answers exactly what she is asked.",
};
const PIM = { name: "Pim Tallow, who looks after the lamps", sprite: "npc_pim" };

// ---------------------------------------------------------------- semijefes y boss
export const TENPENNY = { name: "Major Tenpenny", sprite: "boss_tenpenny", trait: "tough" };
export const HOOKMAN = { name: "The Hookman", sprite: "boss_hookman", trait: "fierce" };
const ENCORE = {
  name: "Old Encore", sprite: "boss_encore", hp: 375, atk: 28,
  phases: [{ at: 1, shell: 0.55 }, { at: 0.67, flood: 0.08, text: "He stands up, and his shadow fills the whole tent. “AGAIN,” he says. Every act of the last thirty years comes out of the dark at the same time, and runs at you.", dry: "He stands up, and his shadow fills the whole tent. “AGAIN,” he says. But you have read the programmes: you say the name of each act before it comes out, and each one bows and disappears." }, { at: 0.34 }],
  floodText: "Thirty years of shows run over you", stunText: "In the empty seats somebody begins to laugh, and then forty people do. He turns round. Nobody has ever laughed in here.",
  rage: { at: 0.34, topics: [], text: "He takes off his white gloves, one finger at a time. “IF YOU STOP NOW,” he says softly, “I WILL ONLY TAKE HALF.”" },
  finishers: ["a condition with if (if you had…, you would…)", "unless or as long as", "provided that, or otherwise"],
  mood: { door: { argue: { hp: 0.9 }, debt: { atk: 0.9 } } },
};

const FOES = {
  phantom: ["Phantom Clown", "phantom_clown"], imp: ["Debt Imp", "debt_imp", "fierce"], bear: ["Chained Bear", "chained_bear", "tough"], knives: ["Masked Knife-Thrower", "knife_thrower", "fierce"],
  manticore: ["Caged Manticore", "manticore", "fierce"], cleaver: ["Cleaver Clown", "cleaver_clown"], doll: ["Possessed Doll", "possessed_doll", "leech"], satyr: ["Satyr Piper", "satyr_piper"],
  teller: ["Crooked Fortune-Teller", "fortune_teller", "leech"], ogre: ["Two-Headed Ogre", "two_headed_ogre", "tough"],
};
const { phantom, imp, bear, knives, manticore, cleaver, doll, satyr, teller, ogre } = FOES;

export const FAIR = {
  name: "The Fair of Hollow Penny", dungeon: "library", level: 9, map: "img/world-fair.png", theme: "town", start: "crooked_gate",
  intro: "A travelling fair that puts itself up every night in an empty field, and is gone at dawn. It costs nothing to go in. The small letters are the expensive part.",
  points: {
    crooked_gate: { name: "The Crooked Gate", icon: "ui_home", x: 49.5, y: 88, text: "The entrance. “COME IN FREE,” says the sign, and under it, in small letters: “Coming out is a different matter.”" },
    losers_row: { name: "Losers' Row", icon: "ui_mistakes", x: 20.8, y: 75, daily: true, foes: [phantom, cleaver], text: "Striped stalls with games, rules and prizes. The rules are painted very small. The prizes are painted very big." },
    pledge_office: { name: "Pledge & Daughters", icon: "ui_read", x: 79.5, y: 76, daily: true, foes: [imp], text: "A wagon full of contracts, stamps and sealing wax. A notice says that by reading the notice you accept it.",
      later: [["last", "write", "A wagon full of contracts, stamps and sealing wax. All the new ones fit on one side of a card, in big letters."]] },
    honest_scale: { name: "The Honest Scale", icon: "ui_match", x: 20, y: 51.5, daily: true, foes: [imp, phantom], text: "Scales as tall as a house. They weigh people, promises and lies, and lies are the heaviest." },
    caravan_row: { name: "Caravan Row", icon: "door", x: 49.5, y: 51, daily: true, foes: [teller, bear], text: "Three old caravans where the artists rest between one show and the next. They are always between one show and the next." },
    highwire_yard: { name: "The Highwire Yard", icon: "ui_mistakes", x: 81.2, y: 52.5, daily: true, foes: [satyr, ogre], text: "Tall poles and a thin rope against the sky. There is washing on it.",
      later: [["net", "take", "Tall poles and a thin rope against the sky. There is nobody on it, and the rope looks happier."], ["net", "law", "Tall poles and a thin rope against the sky. There is nobody on it, and there is a very official stamp on each pole."]] },
    carousel: { name: "The Stopped Carousel", icon: "ui_mistakes", x: 20.3, y: 25, daily: true, foes: [knives, doll], text: "Wooden horses that haven't turned for years. A sign says “DANGER”. Somebody has painted it again this week." },
    big_top: { name: "The Big Top", icon: "ui_mistakes", x: 73.5, y: 28.5, daily: true, foes: [cleaver, ogre], text: "A red and white tent with four hundred seats. There is a show every night, and always the same person in the front row.",
      later: [["last", "write", "A red and white tent with four hundred seats. The people in them have paid, and they can leave."]] },
    menagerie: { name: "The Threadbare Menagerie", icon: "ui_mistakes", x: 81, y: 8.8, daily: true, foes: [manticore, bear], text: "Cages mended with anything that was near. The animals are old, and they complain like people in a waiting room." },
    unlit_ring: { name: "The Unlit Ring", icon: "trap", over: "gate_red", x: 48.7, y: 10.7, lair: true, text: "A ring of sand where nobody practises. The artists walk round it, even when they are late.",
      later: [["last", "tear", "A ring of sand in an empty field. The grass is already coming back."], ["last", "write", "A ring of sand with new lamps all around it. Children practise here now, and they fall down a lot."]] },
    fair_fork: { name: "The Muddy Crossing", x: 49.5, y: 67.4, fork: true, text: "Four paths in purple mud. If you stand still, somebody sells you something." },
  },
  // Caminos: [de, a, puntos pequeños entre medias, trazado en píxeles del mapa de 384x512]. tools/paint_roads.py pinta los que no venían en el dibujo.
  roads: [
    ["crooked_gate", "fair_fork", 0], ["crooked_gate", "losers_row", 1, [[136, 420]]], ["crooked_gate", "pledge_office", 1, [[246, 428]]], ["fair_fork", "losers_row", 0, [[136, 362]]], ["fair_fork", "honest_scale", 1, [[140, 342], [106, 314]]],
    ["fair_fork", "caravan_row", 0], ["fair_fork", "highwire_yard", 1, [[240, 334], [262, 300]]], ["pledge_office", "highwire_yard", 1], ["losers_row", "honest_scale", 1, [[58, 326]]],
    ["honest_scale", "caravan_row", 0], ["caravan_row", "highwire_yard", 0, [[250, 256]]], ["honest_scale", "carousel", 1], ["caravan_row", "carousel", 1, [[136, 196]]], ["caravan_row", "big_top", 1, [[214, 200]]],
    ["highwire_yard", "big_top", 0], ["carousel", "unlit_ring", 1, [[128, 76]]], ["big_top", "unlit_ring", 1, [[214, 110]]], ["big_top", "menagerie", 0], ["menagerie", "unlit_ring", 1, [[248, 66]]],
  ],
  quests: ["m08_1", "m08_2", "m08_3", "m08_4", "m08_5"],
  elites: [
    { ...TENPENNY, at: "caravan_row", text: "The strongest man in the fair is lifting a caravan with one hand, to look for a coin. He puts it down when he sees you. If you can beat him, he says, you win a prize, and if you can't, he does. He has been waiting for somebody for years. You can say no, thank you. He will only cry a little." },
    { ...HOOKMAN, at: "carousel", text: "Something is scratching the wooden horses, one after another, slowly, with a noise like a nail on a plate. You know this story. Everybody knows it: it is late, there is a couple in a cart, and in the morning there is a hook on the door. You can go back to the lights, or you can ask him how the story ends." },
  ],
  lair: { at: "unlit_ring", after: "m08_4", foe: ENCORE, power: 1.3, go: "Step into the Unlit Ring",
    pending: "The debts are still being collected at",
    text: "There is one chair in the front row, and somebody is sitting in it. He is very elegant, with a tall hat, white gloves and two golden horns. He begins to clap before you have done anything.",
    warning: "This fight is much harder than anything else at the fair, and almost nobody wins the first time. If you fall, you wake up in Vell.",
    prep: {
      clause: { effect: "shell", at: "pledge_office", yes: "You have read the first contract of the fair. His papers don't protect him from you.", no: "He is covered in contracts from head to foot. At Pledge & Daughters they keep the first one of all.", again: "Read the first contract again", text: "Mercer Pledge opens the oldest drawer once more. “Slowly, this time,” he says. “The word that you want is a small one.”", won: "“If.” It was there all the time, in the middle of the line.", lost: "“You have skipped a comma,” says Mercer Pledge, very sadly, and he closes the drawer." },
      acts: { effect: "flood", at: "big_top", yes: "You know every act that he has ever asked for. They won't take you by surprise.", no: "He can call back thirty years of shows, all at once. The old programmes are in the Big Top.", again: "Look at the old programmes again", text: "The programmes are still in their box behind the curtain, in order, thirty years of them. You sit down on the drum and begin.", won: "The dogs, the ladder, the girl with the moon. You could call them all by name.", lost: "You fall asleep at year eleven. It wasn't a good year." },
      seats: { effect: "stun", when: ["seats", "keep"], yes: "The people under the carousel are free because of you, and they have come to watch. When he gets angry, they will laugh at him, and he will lose a blow each time.", no: "The seats are empty tonight. You know why, and the fair has thanked you for it." },
      door: { when: ["door", "argue"], yes: "You have already beaten one rule of this fair with words, and he knows it. He is less sure of himself: he is weaker.", no: "You owe the Major a favour, so he has a reason to keep you alive. He has lent you his iron belt: every blow hurts less." },
    },
    end: { save: "last", npc: { name: "Old Encore", sprite: "boss_encore" },
      text: [`Old Encore sits down on the sand. His hat has fallen off, and he looks smaller without it.

“It was a Thursday,” he says. “It was raining. The girl with the moon dropped it, and she laughed, and she did it again. I had never seen anything like it.

“They owed me nothing after that night. I knew it. But if I had said so, they would have packed up and gone, and I would have been alone in a field with a chair. So I said that I had forgotten.”

Behind you there are lights. The artists are standing at the entrance, all of them. They have heard. In your hand you have every contract of the fair.`,
      `Old Encore suddenly sits down on the sand. Without his hat he is not very tall.

“It was a rainy Thursday,” he says. “The girl with the paper moon dropped it and started to laugh. Then she dropped it again on purpose. I had never seen anything like it.

“The debt was paid at that moment, and I knew it. But if I had said so, the fair would have left, and I would have been alone in a field with a chair. So I told them that I had forgotten it.”

The artists of the fair are standing at the entrance behind you, and they have heard everything. You have all the contracts of the fair in your hand.`,
          `Old Encore sits down on the sand, rather suddenly. Without the hat he's not especially tall.

“It was a Thursday,” he says. “Wet. The girl with the moon dropped it, and burst out laughing, and then went and did it again on purpose. I'd never seen anything like it in my life.

“That was the debt paid, there and then, and I knew it. But had I said so, they'd have packed up and gone, and I'd have been left in a field with a chair. So I told them it had slipped my mind.”

There's light behind you. The artists are standing at the entrance, every one of them, and it's clear that they've heard. In your hand are all the contracts of the fair.`],
      question: "What do you do with the contracts?",
      choices: [
        { id: "tear", text: "Tear them all up.", result: "It takes a long time, and everybody helps. At dawn the fair doesn't disappear, for the first time in thirty years. It just stands there in the sun, looking a bit cheap. Then people start to say goodbye. By midday there is only a field with a chair in it. Somebody has left a wet cloak on the chair.", gift: { shards: 13 } },
        { id: "write", text: "Write a new one, fair to everybody.", result: "Mercer Pledge writes, and everybody shouts. “If you want to leave, you can.” “If you work, you get paid.” It fits on one side of a card. The last line is Zella's idea: “There will always be one free seat in the front row, provided that he claps.” He reads it twice. Then he looks for his handkerchief.", gift: { shards: 6, items: ["amulet"] } },
      ] },
  },
};

export const FAIR_QUESTS = {
  m08_1: {
    code: "M08-1", bestAt: 6, title: "Any Prize You Can Carry", kind: "Games", minutes: 15,
    about: "Win three games at the fair, and bring back the front door of a family's house.",
    intro: [`Hunter,

A man called Tobin Ash came to see me this morning. He was wearing two coats. Three nights ago he went to a fair and he bet the front door of his house on a game. He lost. It is winter, he has two children, and his house has a very big hole in it.

The fair is called Hollow Penny. It appears in a field at night, and at dawn it isn't there any more.

If somebody wins three games in one night, they can claim any prize. The door is one of the prizes.

The games aren't false, people say. It is the rules that you must be careful with. Read every word, above all the small ones: if, unless, as long as.

Tobin is waiting for you at the gate.`,
      `Hunter,

This morning a carpenter called Tobin Ash came to see me, wearing two coats. Three nights ago he went to a fair and bet the front door of his house on a game, and he lost. It is the middle of winter, he has two small children, and now there is a big hole where the door used to be.

The fair is called Hollow Penny. It appears in an empty field after dark, and in the morning it has disappeared.

If you win three games in one night, you can ask for any prize that you like, for example the door.

People say that nobody there cheats. They don't need to, because everything is written in the rules. So read them carefully, especially the short words. A word like “unless”, which means “if not”, can make you lose a house.

Tobin is waiting for you at the gate.`,
          `Hunter,

I had a visit this morning from a carpenter called Tobin Ash, who was wearing two coats, one on top of the other. Three nights ago he went to a fair and staked his front door on a game of skill. It turned out that he hadn't any. It's the middle of winter, he has two small children, and there's a large draught where the door used to be.

The fair goes by the name of Hollow Penny. It turns up in a field after dark and by dawn there's no sign that it was ever there.

Win three games in a single night and you may claim any prize you like, the door included.

I'm told that nobody there cheats, exactly. They have no need to: it's all in the rules. So read them, and pay particular attention to the short words. An “unless” can cost you a house.

Tobin will meet you at the gate.`],
    steps: [
      { type: "talk", at: "crooked_gate", npc: TOBIN, go: "Speak to Tobin Ash at the Crooked Gate",
        scene: "At night, at the entrance of the travelling fair. Tobin Ash lost the front door of his house in a game. The player has come to win it back and wants to know what he signed and how the games work.",
        open: ["A man in two coats is waiting under the gate. “You're the hunter,” he says. “I'm the man without a door. My wife says hello. That's not exactly what she says.”",
          "A man who is wearing two coats is stamping his feet to keep warm. “You must be the hunter,” he says. “I am the man who has no front door.”",
          "A man in two coats is stamping his feet under the gate. “You'll be the hunter,” he says. “I'm the one with no front door. My wife sends her regards. I've tidied up the wording a bit.”"],
        goals: [
          { id: "sign", text: "Ask what he signed", rule: "The player has asked what he signed, what the paper said, or what the conditions were." },
          { id: "games", text: "Ask which games you have to win", rule: "The player has asked which or how many games have to be won." },
          { id: "small", text: "Ask if there was anything else on the paper", rule: "The player has asked about small letters, other rules, or anything that he didn't read." },
        ],
        script: [
          { say: ["“I only wanted to win a lamp. It was a nice lamp.”", "“I only wanted to win the lamp. It was a very nice lamp.”",
          "“All I was after was the lamp. It was a really nice lamp.”"], options: {
            easy: [
              { text: "“Did you sign anything before you played?”", ok: true, why: "“Anything” in a question, and past simple with “did”." },
              { text: "“Did you signed anything before you played?”", ok: false, why: "After “did”, the simple verb: “Did you sign…?”" },
              { text: "“Did you sign nothing before you played?”", ok: false, why: "In a question, “anything”: “Did you sign anything?”" }],
            mid: [
              { text: "“Did you sign anything before you started to play?”", ok: true, why: "“Anything” is normal in questions, and “before” + past explains the order." },
              { text: "“Did you signed anything before you started to play?”", ok: false, why: "After “did” we use the basic verb: “sign”." },
              { text: "“Did you sign anything before you to start to play?”", ok: false, why: "After “before” we use a subject and a verb, or “-ing”." }],
            full: [
              { text: "“What exactly did you put your name to?”", ok: true, why: "“Put your name to” a paper: to sign it. The preposition stays at the end." },
              { text: "“What exactly did you put your name?”", ok: false, why: "You put your name “to” something: the “to” is missing." },
              { text: "“To what exactly you put your name?”", ok: false, why: "The question needs “did”: “What exactly did you put your name to?”" }] } },
          { say: ["“Yes. It said: ‘If you lose, we keep the door, unless somebody wins three games in one night.’”", "“Yes, I did. It said that if I lost, they would keep my door until somebody won three games in one night.”",
          "“I did, yes. If I lost, they'd hang on to the door, unless somebody won three games in a single night.”"], options: {
            easy: [
              { text: "“Which games do I have to win?”", ok: true, why: "“Which” for a choice, and “have to” for an obligation." },
              { text: "“Which games have I to win?”", ok: false, why: "“Have to” makes its question with “do”: “do I have to…?”" },
              { text: "“Which games must I to win?”", ok: false, why: "After “must”, no “to”: “must I win?”" }],
            mid: [
              { text: "“Which games do I need to win to get it back?”", ok: true, why: "“To get it back” explains the purpose." },
              { text: "“Which games do I need win for get it back?”", ok: false, why: "We say “need to win”, and “to get” for a purpose." },
              { text: "“Which games need I to win for getting it back?”", ok: false, why: "A normal question is “do I need to win”, with “to get”." }],
            full: [
              { text: "“Does it matter which three, as long as I win them?”", ok: true, why: "“As long as”: only if. A condition with a friendly face." },
              { text: "“Does it matter which three, as long as I will win them?”", ok: false, why: "After “as long as”, present: “as long as I win them”." },
              { text: "“Does it mind which three, so long I win them?”", ok: false, why: "Things “matter”, people “mind”. And “as long as”." }] } },
          { say: ["“The rings, the scale and the cards. They are all easy, until you play.”", "“The rings, then the scale, and then cards. They all look so easy, and that is the problem.”",
          "“Rings, the scale, then cards. And they all look so simple, that's the devil of it.”"], options: {
            easy: [
              { text: "“Was there anything else on the paper?”", ok: true, why: "“Anything else”: something more. A very good question here." },
              { text: "“Was there any other thing more on the paper?”", ok: false, why: "Too many words! “Was there anything else?”" },
              { text: "“There was anything else on the paper?”", ok: false, why: "In a question, the verb goes first: “Was there anything else…?”" }],
            mid: [
              { text: "“Was there anything else written on the paper?”", ok: true, why: "“Anything else written” means more words on the paper." },
              { text: "“Was there anything else wrote on the paper?”", ok: false, why: "We need the past participle: “written”." },
              { text: "“Had there anything else written on the paper?”", ok: false, why: "We say “Was there…?”" }],
            full: [
              { text: "“You didn't happen to read the small print, did you?”", ok: true, why: "“Small print”: the letters that they don't want you to read. And a kind question tag." },
              { text: "“You didn't happen to read the little letters, isn't it?”", ok: false, why: "“La letra pequeña” is “the small print”, and the tag is “did you?”" },
              { text: "“You didn't happen reading the small print, did you?”", ok: false, why: "“Happen to” + verb: “You didn't happen to read…”" }] } },
        ],
        end: ["Tobin goes red. “There was a line at the bottom,” he says. “It was very small. It said: ‘If you can carry it, you can keep it.’ It's a good door. It's oak.” He looks at your arms. The rings are in Losers' Row.",
          "Tobin's face turns a little red. “There was one more line at the bottom,” he says. “‘If you can carry it, you can keep it.’ But it is a very good door. It is made of strong wood, and I made it myself.” The first game, the rings, is in Losers' Row.",
          "Tobin goes slightly pink. “There was a line at the very bottom,” he admits. “‘If you can carry it, you can keep it.’ Only it's a good door, you see. Solid oak. I made it myself.” His eyes rest for a moment on your arms. The rings are over in Losers' Row."],
        fail: "“I'm sorry,” says Tobin. “My ears are cold. All of me is cold. What do you need to know?”" },
      { type: "read", at: "losers_row", title: "The rules of the rings", prop: "ui_read", go: "Play the first game in Losers' Row",
        text: [`There are ten bottles, and you have three rings. The rings are a little too small to go over a bottle. Everybody knows it, and everybody tries.

The rules are painted on the wood:

1. You have three rings.
2. You lose UNLESS a ring touches a bottle.
3. If you argue, you pay double.

The man smiles. He has been smiling for years.`,
        `There are ten bottles, three rings and a man with a very big smile. Everybody knows that the rings are too small to go over the bottles, but people still want to play.

The rules are painted on a piece of wood:

“Each player has three rings. The player loses unless a ring touches a bottle. Players who argue pay twice.”

“Nobody has ever put a ring on a bottle,” says the man happily.`,
          `Ten bottles, three rings, and a man with a smile like a piano. It's common knowledge that the rings are a shade too small to go over the bottles. People queue up regardless.

The rules are painted on a plank, in letters that get smaller as they go along:

“Three rings per player. The player loses unless a ring touches a bottle. Players who argue pay double.”

“Nobody's ever got one on yet,” says the man cheerfully. It strikes you that this is a rather odd thing to boast about.`],
        question: "How do you win?",
        choices: [
          { text: "You throw a ring so that it only touches a bottle.", ok: true, result: "Clink. “Bad luck,” says the man. You put your finger on rule two. He reads it. He reads it again, and his smile gets smaller for the first time in years. “Unless,” he says. “Nobody ever reads ‘unless’.” That is one. The scale is next." },
          { text: "You put a ring over a bottle with a lot of force.", ok: false, result: "The ring can't go over the bottle, but it does touch it. Clink. And you see it now: you lose UNLESS a ring touches a bottle. “I've won,” you say. His smile gets smaller. That is one. The scale is next." },
          { text: "You argue about the size of the rings.", ok: false, result: "Rule three: you pay double. You are so angry that you throw a ring at the wall, and it touches a bottle. Clink. You lose UNLESS a ring touches a bottle. So you have won! That is one. The scale is next." },
        ] },
      { type: "read", at: "honest_scale", title: "The weight of a promise", prop: "ui_match", go: "Play the second game at the Honest Scale",
        text: [`You sit on one side of the giant scale. On the other side there is a small stone.

“Make a promise,” says the scale's keeper. “If it is true, it weighs nothing, and you win. If you can't be sure of it, it is heavy, and you lose.”

The woman before you promised that she would always be happy. They are still trying to lift her out of the hole.`,
        `You sit on one side of an enormous scale, a machine that measures weight. There is a small stone on the other side.

“Make a promise,” says the man who looks after the scale. “If you are sure that you can keep it, it weighs nothing, and you win. If not, it is heavy, and you lose.”

The man before you promised that he would never be late again. You can just see the top of his hat at the bottom of a hole.`,
          `You take a seat in one pan of the enormous scale. In the other there's a pebble.

“Make a promise,” says the keeper. “One that you're certain to keep weighs nothing at all, and you win. Any other kind weighs whatever it's worth, and you lose.”

The gentleman before you swore that he'd never be late again. You can just see the top of his hat, down in the hole.`],
        question: "What do you promise?",
        choices: [
          { text: "“If I win, I'll claim a prize.”", ok: true, result: "A condition, and something that depends only on you. The scale goes up so fast that your hat touches a lamp. “Too honest,” says the keeper, and he gives you a card with a hole in it. That is two. The cards are in Caravan Row." },
          { text: "“I'll win every game tonight.”", ok: false, result: "You can't be sure of that, and the scale knows it. You go down like a piano. The keeper lets you try again. “If I win, I'll claim a prize,” you say from the hole, and up you go. That is two. The cards are in Caravan Row." },
          { text: "“I'll never tell a lie.”", ok: false, result: "That one was a lie already. You go down like a piano. The keeper lets you try again. “If I win, I'll claim a prize,” you say from the hole, and up you go. That is two. The cards are in Caravan Row." },
        ] },
      { type: "read", at: "caravan_row", title: "The house rules", npc: { name: "Ossery Vane, illusionist", sprite: "npc_ossery" }, go: "Play cards with the artists in Caravan Row",
        text: [`Three tired artists are playing cards on a barrel. The house rules are on the wall:

“The highest card wins, unless somebody has a queen.
If somebody has a queen, the lowest card wins.
If two people have a queen, nobody wins, and we have tea.”

You have a TWO. The illusionist has a KING. The strong man has a QUEEN. He is trying not to look at it.`,
        `Three artists are playing cards on a barrel. The rules of their game are on the door of the wagon:

“The highest card wins, unless there is a queen on the table. Then the lowest card wins. If there are two queens, nobody wins, and somebody makes tea.”

You put down a two. The magician puts down a king. The strong man puts down a queen.`,
          `Three artists who should've been in bed hours ago are playing cards on an upturned barrel. The house rules are pinned to the caravan door:

“High card takes it, unless there's a queen on the table, in which case it's the low card. Should there be two queens, the round is void and somebody puts the kettle on.”

You turn over a two. The illusionist lays down a king, with a flourish. The strongman puts down a queen, and looks at it as though it might apologise.`],
        question: "Who wins?",
        choices: [
          { text: "You do, with the two.", ok: true, result: "One queen, so the lowest card wins. The illusionist applauds with two fingers. “A reader,” she says. “We don't get many.” That is three. The door is waiting behind the stalls in Losers' Row, but somebody is standing in front of it." },
          { text: "The illusionist, with the king.", ok: false, result: "The highest card wins UNLESS there is a queen, and there is one. The lowest card wins, and that is your two! The illusionist pushes the cards towards you. That is three. The door is waiting behind the stalls in Losers' Row, but somebody is standing in front of it." },
          { text: "Nobody. You have tea.", ok: false, result: "That is for two queens, and there is only one. So the lowest card wins, and that is your two! They give you tea all the same. That is three. The door is waiting behind the stalls in Losers' Row, but somebody is standing in front of it." },
        ] },
      { type: "fight", at: "losers_row", foes: [cleaver], go: "Claim your prize behind Losers' Row", text: "Somebody in a butcher's apron is standing in front of the prizes. He is a clown, and the red on his face isn't all paint. “If you want the door,” he says, “you must go through me.” It is a joke. He has been waiting all night to say it.", won: "The clown sits down on a big toy bear and thinks about his jokes. Behind him, between the lamps and the bears, there is an oak door." },
      { type: "choose", at: "losers_row", save: "door", go: "Take the door", npc: { name: "Major Tenpenny, keeper of the prizes", sprite: "boss_tenpenny" },
        text: [`It is a beautiful door, and it weighs as much as a horse. You can move it, a little, if you don't breathe.

A giant with a moustache is watching you. He is the keeper of the prizes. “If you can carry it, you can keep it,” he says kindly. “Rule nine. If you can't, it stays. I can carry it for you, of course. You would only owe me one small favour. Everybody here owes one.”

You look at the door again. It has a frame, a handle, and a key in the lock.`,
        `The door is beautiful, but it is as heavy as a horse, and you can only lift one corner.

The man who looks after the prizes is a giant called Major Tenpenny. “If you can carry it, you can keep it,” he says. “That is rule nine. I can carry it for you, if you like. You would only owe me one small favour, which I will ask for later.”

You look at the door again. It is still in its frame, it has a handle, and there is a key in the lock.`,
          `It's a lovely piece of work, and it weighs about the same as a horse. By holding your breath you can get one corner off the ground.

The keeper of the prizes, a giant with a waxed moustache, looks on with sympathy. “If you can carry it, you can keep it,” he says. “Rule nine, I'm afraid. I'd be only too happy to take it for you. It'd just be the one small favour, to be named later. We've all got one.”

You take another look. The door's still in its frame. There's a handle. There's even a key in the lock.`],
        question: "What do you do?",
        choices: [
          { id: "argue", text: "“The rule says ‘carry’. It doesn't say ‘lift’.” And you open the door.", result: "You push the frame up against a wall, turn the key, open the door and walk through it, with one hand on the handle. On the other side there is a kitchen, and a woman in two coats, holding a frying pan. The Major reads rule nine for a long time. Then he takes off his hat to you.", gift: { items: ["amulet"] } },
          { id: "debt", text: "“All right. I owe you a favour.”", result: "He puts the door under his arm, like a loaf of bread, and walks to the village and back in ten minutes. The children are already asleep when you get there. “If I ever need something, I'll say,” says the Major. He writes your name in a small book. It is quite a full book.", gift: { items: ["potion"] } },
        ] },
    ],
    epilogueOn: "door",
    epilogue: { argue: "Tobin Ash's door opens onto his street again. Once a month, for a moment, it opens onto a fair. The children think that it is the best door in the world.", debt: "Tobin Ash's house is warm. Somewhere, in a small book, there is a line with your name on it and nothing next to it yet." },
    reward: { xp: 145, shards: 5, items: ["potion", "scroll"], piece: "fair_ring", best: ["aegis"] },
  },

  m08_2: {
    code: "M08-2", bestAt: 5, title: "Never Touch the Ground", kind: "A way out", minutes: 14,
    about: "A tightrope walker can't come down until her contract ends, and it never ends. Find a legal way to free her.",
    intro: [`Hunter,

A letter arrived this morning, tied to a pigeon. It is from a woman called Zella Sparrow. She works at a fair called Hollow Penny, and she walks on a rope, very high up.

She has been up there for nine years.

She signed a contract. It says that she can't come down while the fair is open, and the fair is always open. If she comes down anyway, her whole family will have to pay.

So a ladder isn't enough. You need a reason, and it has to be in the contract. Somewhere in it there is a word like “unless”. There always is.

Speak to her first. You will have to shout.`,
      `Hunter,

This letter arrived this morning, carried by a bird. It is from Zella Sparrow, who walks on a high rope at the fair of Hollow Penny, and who would like to stop.

She has been up there for nine years.

There is a contract, of course, a paper that she signed. It says that she must not come down while the fair is open, and the fair is always open. If she climbs down, her whole family will have to pay.

So a ladder is not enough. You have to find a reason that is already written in the contract. Contracts almost always have an “unless” somewhere.

Talk to her first. You will probably have to shout.`,
          `Hunter,

The enclosed reached me this morning, by pigeon. It's from one Zella Sparrow, who walks the tightrope at a fair called Hollow Penny, and would very much like to stop.

She's been up there for nine years.

There's a contract, naturally. She isn't to come down for as long as the fair is open, and the fair is never anything else. Were she to climb down regardless, the debt would fall on her entire family.

A ladder, in other words, won't do it. What's needed is a reason, and one that's already there in writing. I've never yet seen a contract without an “unless” in it somewhere.

Have a word with her to begin with. You may need to raise your voice.`],
    steps: [
      { type: "talk", at: "highwire_yard", npc: ZELLA, go: "Speak to Zella Sparrow in the Highwire Yard",
        scene: "Under a very high tightrope. Zella Sparrow has lived on the rope for nine years because of a contract. The player shouts up to her to find out what it says and how things were on the day that she signed.",
        open: ["There is a small figure up on the rope, between two shirts. She is knitting. “Hello!” she shouts. “Are you real? I had a very interesting talk with a bird yesterday!”",
          "High above you, somebody is sitting on the rope between two shirts that are drying, and she is knitting. “Hello!” she shouts. “Are you real? I only ask because yesterday I had a long talk with a bird.”",
          "High up on the rope, between two drying shirts, somebody's sitting and knitting. “Hello there!” she calls. “Are you real? Only I had such a nice long chat with a pigeon yesterday!”"],
        goals: [
          { id: "says", text: "Ask what the contract says", rule: "The player has asked what the contract says or what the conditions are." },
          { id: "down", text: "Ask what would happen if she came down", rule: "The player has asked what happens or would happen if she comes down." },
          { id: "day", text: "Ask what was different when she signed", rule: "The player has asked about the day she signed, how things were then, or what has changed since." },
        ],
        script: [
          { say: ["“Did you get my letter? Good pigeon!”", "“So you got my letter! I didn't think that the bird would arrive.”",
          "“So you got my letter! I must say, I'd given up on that pigeon.”"], options: {
            easy: [
              { text: "“Yes! What does your contract say?”", ok: true, why: "A paper “says” things in English. And you need “does”." },
              { text: "“Yes! What says your contract?”", ok: false, why: "The question needs “does”: “What does your contract say?”" },
              { text: "“Yes! What does your contract tell?”", ok: false, why: "“Tell” needs a person. A paper “says”: “What does it say?”" }],
            mid: [
              { text: "“Can you tell me what your contract says?”", ok: true, why: "Inside a question the order is normal: “what your contract says”." },
              { text: "“Can you tell me what does your contract say?”", ok: false, why: "After “Can you tell me” we don't use “does”." },
              { text: "“Can you tell me what says your contract?”", ok: false, why: "The subject goes before the verb: “your contract says”." }],
            full: [
              { text: "“I did! What are the terms of your contract?”", ok: true, why: "“Terms”: the conditions of a contract. Always plural." },
              { text: "“I did! Which is the term of your contract?”", ok: false, why: "Conditions are “terms”, in the plural: “What are the terms?”" },
              { text: "“I got! What are the terms of your contract?”", ok: false, why: "The short answer to “did you get” is “I did”." }] } },
          { say: ["“I have to stay up here as long as the fair is open! Unless… something. I can't read it from here!”", "“It says that I must stay on the rope while the fair is open! There is an ‘unless’ after that, but the letters are so small, and I am so high up!”",
          "“That I'm to stay on the wire for as long as the fair's open! There's an ‘unless’ after it, but the print's so small, and I'm so far up!”"], options: {
            easy: [
              { text: "“What would happen if you came down?”", ok: true, why: "Second conditional: “would” + “if” + past." },
              { text: "“What would happen if you would come down?”", ok: false, why: "After “if”, past, not “would”: “if you came down”." },
              { text: "“What will happened if you come down?”", ok: false, why: "“What will happen if you come down?”: the simple verb after “will”." }],
            mid: [
              { text: "“What would happen if you climbed down?”", ok: true, why: "An imaginary situation: “would” + verb, “if” + past." },
              { text: "“What would happen if you would climb down?”", ok: false, why: "Don't use “would” after “if”." },
              { text: "“What will happen if you climbed down?”", ok: false, why: "With “if” + past we use “would”." }],
            full: [
              { text: "“And supposing you just climbed down?”", ok: true, why: "“Supposing” + past: imagine that. Shorter than “what would happen if”." },
              { text: "“And supposing you would just climb down?”", ok: false, why: "“Supposing” works like “if”: past, without “would”." },
              { text: "“And in case you just climbed down?”", ok: false, why: "“In case” is for being ready for something. Here: “supposing” or “what if”." }] } },
          { say: ["“Then my mother, my brothers and my aunt would have to come up! My aunt is eighty!”", "“My whole family would have to pay! My aunt is eighty, and she feels ill if she stands on a chair!”",
          "“Then they'd take it out on the family! My aunt's eighty, and she gets dizzy on a chair!”"], options: {
            easy: [
              { text: "“Was anything different when you signed it?”", ok: true, why: "“Anything different”: the adjective goes after “anything”." },
              { text: "“Was different anything when you signed it?”", ok: false, why: "“Was anything different…?”" },
              { text: "“Was anything different when you were signed it?”", ok: false, why: "She signed it: “when you signed it”." }],
            mid: [
              { text: "“Has anything changed since you signed it?”", ok: true, why: "“Has changed” + “since” talks about a period until now." },
              { text: "“Has anything changed since you have signed it?”", ok: false, why: "After “since” we use the past simple for the starting point." },
              { text: "“Is anything changed since you signed it?”", ok: false, why: "We say “has changed”, not “is changed”." }],
            full: [
              { text: "“Has anything changed down here since you signed?”", ok: true, why: "“Since” + past simple, with the present perfect in the main part." },
              { text: "“Did anything change down here since you signed?”", ok: false, why: "With “since”, present perfect: “Has anything changed…?”" },
              { text: "“Has anything changed down here from you signed?”", ok: false, why: "The starting point takes “since”: “since you signed”." }] } },
        ],
        end: ["Zella stops knitting. “There was a net!” she shouts. “A big one, under the rope! They took it away to wash it. That was nine years ago.” She thinks. “It wasn't that dirty.” The contract is in the wagon of Pledge & Daughters.",
          "Her needles stop. “There used to be a net!” she shouts. “A very big one. They took it away to wash it.” She stops. “That was nine years ago, and it wasn't very dirty.” Her contract is at Pledge & Daughters, in the wagon with all the papers.",
          "The needles stop. “Well, there used to be a net!” she calls. “A great big one. They took it down to be washed.” A pause. “Come to think of it, that was nine years ago, and it wasn't that dirty.” The contract's with Pledge & Daughters, in the wagon with all the stamps."],
        fail: "“I can't hear you!” shouts Zella. “It's the wind! Is it about the pigeon?”" },
      { type: "talk", at: "pledge_office", npc: MERCER, go: "Ask to see the contract at Pledge & Daughters", price: 9, lowest: 3,
        scene: "In the wagon of Pledge & Daughters, full of contracts. The player wants to see Zella Sparrow's contract. Mercer Pledge asks 9 rune shards for looking at it.",
        open: ["“Sparrow, Zella,” says Mercer Pledge, and finds it in one second. “You may look at it for nine shards. You may understand it for free.”",
          "“Zella Sparrow,” says Mercer Pledge, who looks after all the contracts of the fair. He puts his hand on the right paper without looking. “It costs nine shards to see it.”",
          "“Sparrow, Zella,” says Mercer Pledge, laying a hand on it without so much as turning round. “Nine shards to look at it. Understanding it is entirely at your own risk.”"],
        goals: [
          { id: "friend", text: "Give him a reason to lower the price", rule: "The player has given a reason: they are a friend of the artist, they only need one line, they only need a copy, or similar." },
          { id: "offer", text: "Make a clear offer with a condition", rule: "The player has proposed a specific price or an exchange, ideally with if." },
          { id: "walk", text: "Be ready to leave, politely", rule: "The player has politely shown that they may leave or do without it." },
        ],
        script: [
          { say: "“Nine shards. It is a very well-written contract.”", options: [
            { text: "“If I only read one line, will it be cheaper?”", ok: true, why: "“If” + present, “will” in the other half. And a very good idea." },
            { text: "“If I will only read one line, will it be cheaper?”", ok: false, why: "After “if”, present: “If I only read one line…”" },
            { text: "“If I only read one line, it will be more cheap?”", ok: false, why: "“Cheaper”, and in the question “will” goes first: “will it be cheaper?”" }] },
          { say: "“One line! Six, then. Which one?”", price: 6, no: "“{price} shards. The commas are included.”", options: [
            { text: "“The one with ‘unless’. I'll give you three if you find it.”", ok: true, why: "An offer with a condition: he can't resist that." },
            { text: "“The one with ‘unless’. I give you three if you will find it.”", ok: false, why: "The other way round: “I'll give you three if you find it.”" },
            { text: "“The one with ‘unless’. I'd give you three if you find it.”", ok: false, why: "A real offer: “I'll give you three if you find it.” “I'd” goes with “if you found it”." }] },
          { say: "“I ALWAYS find it. Five.”", price: 5, no: "“The law is the law. {price} shards.”", options: [
            { text: "“Then I'll go, unless you change your mind.”", ok: true, why: "“Unless” + present: he is listening to his favourite word." },
            { text: "“Then I'll go, unless you don't change your mind.”", ok: false, why: "“Unless” is already negative: “unless you change your mind”." },
            { text: "“Then I'll pay you ten, as you want.”", ok: false, why: "He had already come down to five! Try walking to the door." }] },
        ],
        close: { say: "“Unless…” He closes his eyes, happy. “Three shards. You are a dangerous person.”", price: 3, no: "“{price} shards. And mind the wax.”" },
        end: ["He puts his finger under the line. “The Artist shall stay on the wire UNLESS the Fair fails to give her a safety net.” You read it twice. So where is the net? Something that big must be somewhere. The artists in Caravan Row say that nothing at the fair is ever thrown away: it goes to the Menagerie.",
          `He finds the line at once. “‘The artist must stay on the rope, unless the fair fails to give her a safety net.’” A safety net catches a person who falls. He looks at the line, and then at you.

In Caravan Row people say that the fair never throws anything away. Old things are used again in the Menagerie, where the animals live.`,
          "His finger comes down on it at once. “‘The Artist shall remain on the wire, unless the Fair fails to provide a safety net.’” He looks at the line, and then rather hard at you. In Caravan Row they tell you that nothing at this fair is ever thrown away. Whatever's worn out ends up at the Menagerie, holding something in."],
        fail: "“Nine shards,” says Mercer Pledge, “plus one for the chair.” You hadn't noticed that you were sitting down." },
      { type: "fight", at: "big_top", foes: [ogre], go: "Go through the Big Top to the Menagerie", text: "The way to the cages goes behind the big tent. An ogre is guarding it, and he has two heads. “If he has a token, he can go in,” says one. “Unless it is Tuesday,” says the other. “It IS Tuesday.” They look at you, and for once they agree.", won: "“If you had listened to me…” says the first head. “If I had listened to you, we'd be dead!” says the second. You leave them there. The cages are straight on." },
      { type: "read", at: "menagerie", title: "The lion's cage", prop: "ui_match", go: "Look for the net in the Threadbare Menagerie",
        text: [`An old lion is asleep in a cage. One whole side of the cage is broken, and somebody has mended it with a very big net. There is a label on the net:

“PROPERTY OF THE HIGHWIRE. If you take this down, put it back the same day. If you don't, tell Mr Pledge, because it changes everything.”

The lion opens one eye. The net is the only thing between you.`,
        `An old lion is sleeping in the last cage. One side of the cage broke a long time ago, and somebody has repaired it with a very big net. There is a label on a corner of the net:

“This belongs to the high rope. If somebody takes it down, it must be put back before night. If not, tell Mr Pledge, because this changes a contract.”

The lion opens one eye. There is nothing between you and the lion except the net.`,
          `There's an elderly lion asleep in the last cage. The whole of one side has rusted away at some point, and been made good with an extremely large net. Sewn into a corner of it is a label:

“Property of the Highwire. Should this be taken down for any reason, it must be back up by nightfall. Failing that, inform Mr Pledge, as it will affect a contract.”

The lion opens an eye. It occurs to you that there's nothing whatever between the two of you except the evidence.`],
        question: "What does the net prove?",
        choices: [
          { text: "The fair hasn't given Zella a safety net, so the contract is finished.", ok: true, result: "“Unless the Fair fails to give her a safety net.” They have failed for nine years. Zella has been free since the first night, and nobody told her. Now you only need to decide how to show it." },
          { text: "The net belongs to the lion now.", ok: false, result: "It says “Property of the Highwire”! The fair had to give Zella a net, and it is here. So the contract finished nine years ago, on the first night, and nobody told her. Now you only need to decide how to show it." },
          { text: "Zella has to wait until the net is clean.", ok: false, result: "Nobody ever washed it. The fair had to give her a net and it didn't, so the contract finished nine years ago, on the first night. Nobody told her. Now you only need to decide how to show it." },
        ] },
      { type: "choose", at: "menagerie", save: "net", go: "Decide how to use the net", title: "The evidence", prop: "ui_mistakes",
        text: [`If you take the net to the Highwire Yard, Zella can jump down tonight, in one minute. But the lion's cage won't have a side any more, and the lion has woken up.

If you leave it here, you can bring Mr Pledge to see it. He loves the law. If he sees the label, he will have to stamp the contract “finished”. But he will ask you for money, because he always does, and Zella will have to wait until he has filled in the forms.`,
        `If you take the net to Zella now, she could be on the ground in a minute. However, the lion's cage would be open on one side, and he is waking up.

If you leave the net where it is, you can bring Mercer Pledge to see it. He would have to obey the label, and he would cancel the contract. But he would ask for money, it would take a long time, and she has already waited for nine years.`,
          `Take the net to the Highwire Yard, and Zella could be on the ground in a minute flat. The lion, on the other hand, would be a cage short of a side, and he seems to be waking up.

Leave it where it is, and you could bring Mercer Pledge to have a look. He'd be bound by that label, and he'd stamp the thing “void” with tears in his eyes. He'd also charge you for it. And there'd be forms, and she's waited nine years already.`],
        question: "What do you do?",
        choices: [
          { id: "take", text: "Take the net to Zella, now.", result: "You untie the last knot. For a moment nothing happens. Then something that isn't the lion comes out of the next cage. The net was holding that one, too." },
          { id: "law", text: "Bring Mercer Pledge to see the label.", result: "Mercer Pledge reads the label through his tiny glasses. He reads it again. “Oh, that is beautiful,” he says, and he blows his nose. Then he presents his bill. It takes him three hours, four forms and two shards of your money, but there isn't a court in the world that could put her back up there.", gift: { items: ["scroll"] } },
        ] },
      { at: "menagerie", on: "net", by: {
        law: { skip: true },
        take: { type: "fight", foes: [manticore], go: "Deal with what was in the next cage", text: "It has the body of a lion, the tail of a scorpion and the face of a man who has been kept waiting. The old lion takes one look at it and pulls his cage door shut from the inside.", won: "The manticore goes back into its cage and turns its face to the wall. You run through the fair with a net over your shoulder. People think that it is part of the show." },
      } },
      { at: "highwire_yard", on: "net", by: {
        take: { type: "read", title: "Jump!", npc: { name: "Zella Sparrow", sprite: "npc_zella" }, go: "Take the net to Zella in the Highwire Yard",
          text: [`You tie the net under the rope. Zella looks down. “It's a long way,” she says. “I had forgotten.”

“If you jump, I'll catch you!” says a clown. “If I had wings, I'd fly,” says Zella. “But I haven't.” She is shaking.

She needs to hear one good, true sentence.`,
          `You tie the net between the poles. Zella looks down. “It is a long way,” she says, in a very different voice. “I had forgotten that.”

A lot of people have come to watch. A clown shouts that he will catch her, although he could not catch anything. She doesn't look at him. She looks at you, and she waits for you to say something that she can trust.`,
          `The net goes up between the poles. Zella looks over the edge of her world. “It's a long way,” she says, in quite a different voice. “I'd forgotten that.”

A crowd has gathered. “If you jump, I'll catch you, darling!” shouts a clown, who couldn't catch a cold. She isn't looking at him. She's looking at you, and waiting for something she can put her weight on.`],
          question: "What do you shout?",
          choices: [
            { text: "“The net will hold you. I tied it myself, and I checked it twice.”", ok: true, result: "She folds her knitting. She puts it in her pocket, and she steps off the rope as if it were a pavement. She goes up and down three times in the net, and each time she laughs louder. Then she stands on the ground, and she can't walk: it doesn't move enough." },
            { text: "“If you had jumped nine years ago, you'd be down now!”", ok: false, result: "It is true, and it is the worst thing that anybody could say. She sits down again. It takes an hour, and a pigeon, before she jumps. Then she stands on the ground, and she can't walk: it doesn't move enough." },
            { text: "“Jump, unless you're afraid!”", ok: false, result: "“I AM afraid!” she shouts. You climb up to her, and it is terrible up there. You jump together. Then she stands on the ground, and she can't walk: it doesn't move enough." },
          ] },
        law: { type: "read", title: "The stamp", npc: MERCER, go: "Go with Mercer Pledge to the Highwire Yard",
          text: [`Mercer Pledge stands under the rope and reads aloud:

“The Artist shall stay on the wire unless the Fair fails to give her a safety net. The Fair has failed. So the Artist is free, provided that somebody asks for it in the correct words.”

He looks at you over his glasses. “What do you ask?”`,
          "Mercer Pledge stands under the rope. “‘The artist must stay on the rope, unless the fair fails to give her a safety net.’ The fair has failed to do this. So the artist can come down, if somebody asks me in the correct way.” He looks at you over his glasses. “Well?”",
          `Mercer Pledge takes up a position beneath the rope and clears his throat.

“‘The Artist shall remain on the wire, unless the Fair fails to provide a safety net.’ It has so failed. The Artist is therefore at liberty to come down, provided that the request is put to me in due form.” He looks at you over the top of his glasses. He's enjoying himself enormously. “Well?”`],
          question: "What do you ask?",
          choices: [
            { text: "“I ask that the contract be finished, since there has been no net for nine years.”", ok: true, result: "BANG goes the stamp. It is a lovely sound. They bring a ladder, and Zella comes down it step by step, holding her knitting. On the ground she can't walk: it doesn't move enough. Mercer Pledge offers her his arm. “No charge,” he says, and he goes red." },
            { text: "“I ask for another net.”", ok: false, result: "“If there were a net, she would have to stay!” says Mercer Pledge, horrified. He whispers the right words to you, and he charges you for them. BANG goes the stamp. They bring a ladder. On the ground Zella can't walk: it doesn't move enough." },
            { text: "“I ask you to be nice.”", ok: false, result: "“There is no form for that,” says Mercer Pledge. He whispers the right words to you, and he charges you for them. BANG goes the stamp. They bring a ladder. On the ground Zella can't walk: it doesn't move enough." },
          ] },
      } },
    ],
    epilogueOn: "net",
    epilogue: { take: "Zella Sparrow sleeps in a bed now, but she has tied it to the ceiling. Every artist at the fair knows who carried the net.", law: "Zella Sparrow sleeps in a bed now, but she has tied it to the ceiling. Mercer Pledge has put her old contract in a frame." },
    reward: { xp: 165, shards: 6, items: ["potion", "aegis"], piece: "fair_slippers", best: ["scroll"] },
  },

  m08_3: {
    code: "M08-3", bestAt: 6, title: "The Empty Seats", kind: "Mystery", minutes: 14,
    about: "At every show the lights go out for a moment, and some of the audience are gone. Find out where they are.",
    intro: [`Hunter,

Every night there is a show in the big tent of the fair of Hollow Penny. Every night the lights go out for a moment, just before the end. When they come back, some of the seats are empty.

Last night it was six people. Nobody saw them leave.

At the fair they say that it is Ossery Vane, the illusionist, because making things disappear is her job. Others say that it is the old lion, because he is a lion.

Look at the empty seats first. Then find out where the lion was, and where Ossery was, in the dark. If neither of them did it, ask yourself who can turn off the lights.`,
      `Hunter,

There is a show every night in the big tent at Hollow Penny, and every night, just before the end, all the lamps go out. When the light comes back, some of the seats are empty.

Last night six people disappeared, and nobody saw them leave.

Half of the fair thinks that Ossery Vane did it, because she is a magician and her job is to make things disappear. The other half thinks that it was the lion, because he is a lion.

First look at the empty seats. Then find out where the lion and the magician were when it was dark. If neither of them did it, find out who looks after the lamps.`,
          `Hunter,

There's a show every night in the big tent at Hollow Penny, and every night, shortly before the end, all the lamps go out. It's only for a moment. When they come back on, there are seats with nobody in them.

It was six last night, and not a soul saw them go.

Popular opinion is divided. Half the fair blames Ossery Vane, the illusionist, on the grounds that making things vanish is what she's paid for. The other half blames the lion, on the grounds that he's a lion.

I'd begin with the seats themselves. After that, establish where the lion was in the dark, and where the lady was. And if it turns out that it was neither, it might be worth asking who's in charge of the lamps.`],
    steps: [
      { type: "read", at: "big_top", title: "Six empty seats", prop: "ui_read", go: "Look at the empty seats in the Big Top",
        text: [`Under each empty seat there is a token. They are different colours, but on the back they all say the same:

“If the holder is sitting here when the last bell rings, the debt must be paid tonight.”

You look at some other tokens, from people who didn't disappear. On the back of those it only says: “Thank you.”

There is no blood and there are no signs of a fight. One of them has even folded his blanket.`,
        `There is a token, the little piece of card that people buy to enter the show, under each empty seat. On the back of every one there are the same words:

“If the owner of this token is sitting here when the last bell rings, the debt must be paid tonight.”

You ask some people who did not disappear to show you theirs. On the back it only says “Thank you for coming.”

There is no blood, and nothing has been broken. One person even folded their blanket before leaving.`,
          `There's a token under every one of the empty seats. They were bought on different days and at different prices, but turn them over and they all say the same thing:

“Should the holder be seated here at the last bell, the debt falls due tonight.”

You ask a few people who didn't vanish if you might see theirs. On the back it says “Thank you for coming.”

There's no blood, and nothing's been knocked over. Whoever was in number thirteen took the trouble to fold their blanket.`],
        question: "What did the six people have in common?",
        choices: [
          { text: "They all owed something, and they had to pay at the last bell.", ok: true, result: "If they weren't in their seats when the bell rang, they didn't have to pay. So they had a very good reason to disappear. You write that down, with a question mark. Now, the lion." },
          { text: "They all had cheap tokens.", ok: false, result: "The prices were different. It is the back that is the same: if they were in their seats at the last bell, they had to pay their debt. So they had a very good reason to disappear! You write that down, with a question mark. Now, the lion." },
          { text: "They were all afraid of lions.", ok: false, result: "Nobody has said so. Look at the back of the tokens: if they were in their seats at the last bell, they had to pay their debt. So they had a very good reason to disappear! You write that down, with a question mark. Now, the lion." },
        ] },
      { type: "read", at: "menagerie", title: "Where was the lion?", prop: "ui_mistakes", go: "Check on the lion in the Threadbare Menagerie",
        text: [`The lion is asleep. You make a list:

- The cage is locked, and the lock is on the OUTSIDE.
- The key is on a nail, and it is covered in dust.
- His dinner from last night is still there. It is six sausages.
- He has four teeth.

Next to the cage there is a man sweeping. “If he had gone out,” says the man, “he'd have asked me for his slippers.”`,
        `The lion is fast asleep. You write down what you see.

His cage is locked from the outside. The key is hanging on the wall, and there is a lot of dust on it. He has not touched last night's dinner, which was sausages. He only has four teeth.

A man who is cleaning the floor looks at you. “Him?” he says. “He is too old to go out.”`,
          `He's fast asleep. You draw up a list all the same:

The cage is locked, from the outside. The key's hanging from a nail, under a good quarter-inch of dust. Last night's dinner hasn't been touched, and it was sausages. As far as you can tell without waking him, he's down to four teeth.

A man with a broom stops to see what you're doing. “Him?” he says. “If he'd been out, he'd have been wanting his slippers.”`],
        question: "Could it have been the lion?",
        choices: [
          { text: "No. If he had gone out, the key wouldn't have dust on it.", ok: true, result: "And a lion who had eaten six people wouldn't dream of sausages. You take him off the list, and you put the blanket back over his feet. Next: Ossery Vane, in Caravan Row." },
          { text: "Yes. He wasn't hungry because he had already eaten.", ok: false, result: "With four teeth? And the key has dust on it: if somebody had opened the cage, it wouldn't. You take him off the list, and you put the blanket back over his feet. Next: Ossery Vane, in Caravan Row." },
          { text: "Yes. He opened the cage himself.", ok: false, result: "The lock is on the outside, and the key has dust on it: if somebody had opened the cage, it wouldn't. You take him off the list, and you put the blanket back over his feet. Next: Ossery Vane, in Caravan Row." },
        ] },
      { type: "talk", at: "caravan_row", npc: OSSERY, go: "Speak to Ossery Vane in Caravan Row",
        scene: "In the caravan where Ossery Vane keeps the costumes of the fair. Everybody says that she makes the audience disappear. The player wants to know where she was during the blackout and if she has noticed anything strange.",
        open: ["“If I had made them disappear,” says Ossery Vane, “there would have been music.” She is counting red noses. There are six fewer than there should be.",
          "“If I had done it, there would have been music and white birds,” says Ossery Vane, the magician. She is counting red clown noses into a box, and she doesn't like the number.",
          "“Had it been me,” says Ossery Vane without preamble, “there'd have been music. And doves.” She's counting red noses into a box, and evidently getting a number she doesn't like."],
        goals: [
          { id: "where", text: "Ask where she was in the dark", rule: "The player has asked where she was or what she was doing when the lights went out." },
          { id: "missing", text: "Ask about the missing costumes", rule: "The player has asked what is missing, or about the noses, the coats or the costumes." },
          { id: "lights", text: "Ask about the lamps or the marks on the coats", rule: "The player has asked when or why the lights go out, who looks after them, or what is on the coats when they come back." },
        ],
        script: [
          { say: ["“Go on. Ask me. Everybody thinks it.”", "“Well, ask your question. Everybody thinks that I did it.”",
          "“Well, go on, out with it. They're all thinking it.”"], options: {
            easy: [
              { text: "“What were you doing when the lights went out?”", ok: true, why: "Past continuous for the long action, past simple for the moment." },
              { text: "“What did you do when the lights were going out?”", ok: false, why: "The other way round: “What were you doing when the lights went out?”" },
              { text: "“What were you do when the lights went out?”", ok: false, why: "“Were” + -ing: “What were you doing?”" }],
            mid: [
              { text: "“Where were you when the lights went out?”", ok: true, why: "“When the lights went out” is a moment in the past." },
              { text: "“Where were you when the lights were go out?”", ok: false, why: "“Go out” is not passive: “the lights went out”." },
              { text: "“Where you were when the lights went out?”", ok: false, why: "In a question the verb goes before the subject: “Where were you?”" }],
            full: [
              { text: "“Is there anybody who can vouch for you?”", ok: true, why: "“Vouch for” somebody: to say that you are sure of them." },
              { text: "“Is there anybody who can vouch of you?”", ok: false, why: "“Vouch for” somebody." },
              { text: "“Is there somebody that can answer by you?”", ok: false, why: "“Responder por alguien” is “vouch for somebody”." }] } },
          { say: ["“I was in the middle of the stage with a rabbit. Four hundred people saw me. Ask the rabbit.”", "“I was in the middle of the stage with a rabbit in my hands, and four hundred people were looking at me. You can ask the rabbit.”",
          "“I was centre stage, holding a rabbit, in front of four hundred people. Three hundred and ninety-four, by the end. You may ask the rabbit.”"], options: {
            easy: [
              { text: "“Is there anything missing from your costumes?”", ok: true, why: "“Is there anything missing?”: the usual question when something isn't there." },
              { text: "“Does it lack anything of your costumes?”", ok: false, why: "“¿Falta algo?” is “Is there anything missing?”" },
              { text: "“Is there anything miss from your costumes?”", ok: false, why: "The adjective is “missing”." }],
            mid: [
              { text: "“Has anything been taken from your costumes?”", ok: true, why: "“Has been taken” is a passive: we don't know who took it." },
              { text: "“Has anything been took from your costumes?”", ok: false, why: "The passive needs the past participle: “taken”." },
              { text: "“Has anything taken from your costumes?”", ok: false, why: "It needs “been”: the thing did not take something." }],
            full: [
              { text: "“You seem to be six noses short.”", ok: true, why: "“To be… short”: to have fewer than you need. You have counted too." },
              { text: "“You seem to lack of six noses.”", ok: false, why: "“Lack” takes no “of”: “You seem to lack six noses”, or better, “to be six noses short”." },
              { text: "“You seem that you have six noses less.”", ok: false, why: "“You seem to have…”: “seem” + “to”." }] } },
          { say: ["“Six noses and six coats! Every night! And in the morning they are back, folded, and dirty.”", "“Six noses and six coats, and it happens every night. In the morning they are back, folded very nicely, but very dirty.”",
          "“Six noses, six coats, and it's the same every night. They turn up again next morning, beautifully folded and absolutely filthy.”"], options: {
            easy: [
              { text: "“Dirty? What with?”", ok: true, why: "“Dirty with” something: the preposition stays, even in a tiny question." },
              { text: "“Dirty? Of what?”", ok: false, why: "“Dirty with” something: “What with?”" },
              { text: "“Dirty? How dirty is of?”", ok: false, why: "Just “What with?”" }],
            mid: [
              { text: "“What kind of dirt is on them when they come back?”", ok: true, why: "“Dirt” is uncountable, so it takes “is”." },
              { text: "“What kind of dirt are on them when they come back?”", ok: false, why: "“Dirt” is singular: “is on them”." },
              { text: "“What kind of dirt is on them when they will come back?”", ok: false, why: "After “when” we use the present." }],
            full: [
              { text: "“Filthy with what, if you don't mind my asking?”", ok: true, why: "“If you don't mind my asking”: a polite cushion for a rude question." },
              { text: "“Filthy with what, if it doesn't mind you that I ask?”", ok: false, why: "“If you don't mind my asking”: the person minds, not the thing." },
              { text: "“Filthy from what, if you don't mind to be asked?”", ok: false, why: "“Mind” + -ing: “if you don't mind being asked” or “my asking”." }] } },
        ],
        end: ["“With sand, and with old black grease,” says Ossery. “There is grease like that in only one place: under the Stopped Carousel. And I'll tell you one more thing. The lamps don't go out AT the last bell. They go out one minute BEFORE.” The oil for the lamps comes from a stall in Losers' Row.",
          "“Sand and old black grease, the thick oil that goes on wheels,” says Ossery. “You can only find that under the Stopped Carousel, the old ride with wooden horses. And I will tell you something else. The lamps don't go out when the last bell rings. They go out one minute before.” The oil for the lamps comes from a stall in Losers' Row.",
          "“Sand,” says Ossery, “and old black axle grease. There's only one place here that you'd find that, and it's under the Stopped Carousel. And here's another thing for nothing. The lamps don't go out on the last bell. They go a minute before it. Every time.” The oil for them comes from a stall in Losers' Row."],
        fail: "“I am an artist,” says Ossery Vane, “not a door.” She disappears. You can see her shoes under the curtain." },
      { type: "read", at: "losers_row", title: "The oil seller's book", prop: "ui_read", go: "Ask about lamp oil in Losers' Row",
        text: [`The oil seller writes down everything he sells:

FOR THE BIG TOP: a full can lasts until midnight. The last bell rings at eleven.
MONDAY: Pim Tallow bought a full can.
TUESDAY, WEDNESDAY, THURSDAY: Pim Tallow bought HALF a can. He said: “If I need more, I'll come back.” He didn't come back.

“He's a good boy,” says the oil seller. “But I told him: if you put in half a can, it won't last until the bell!”`,
        `The man who sells oil writes down everything.

“Lamps of the big tent: one can of oil lasts until midnight. The last bell is at eleven. Monday: one can, to young Pim Tallow. Tuesday: half a can, to the same boy. Wednesday: half. Thursday: half.”

“He is a nice boy,” says the man, “but I told him that half a can is not enough. The lamps will go out one minute before the bell. ‘Will they?’ he said. ‘How interesting.’”`,
          `The oil seller turns out to be one of nature's bookkeepers.

“Big Top, lamps of. One can sees them through to midnight. Last bell is at eleven. Monday: one can, to young Pim Tallow. Tuesday: half a can, same. Wednesday, half. Thursday, half. Says he'll be back if he runs short. Hasn't been.”

“Nice enough lad,” says the oil seller, “only he can't do sums. I told him, half a can won't see you to the bell. It'll give out on you a minute before. ‘Will it?’ he says. ‘Fancy that.’”`],
        question: "Why do the lamps go out?",
        choices: [
          { text: "Pim Tallow puts in too little oil on purpose, so that they go out before the bell.", ok: true, result: "He knows exactly how long half a can lasts. In that one dark minute six people put on six noses and walk out with the clowns. If they aren't in their seats at the bell, they don't have to pay. So they must be somewhere now, and you have a good idea where." },
          { text: "Pim Tallow is poor, and he saves oil.", ok: false, result: "Then why did he smile? He knows exactly how long half a can lasts. In that one dark minute six people put on six noses and walk out with the clowns. If they aren't in their seats at the bell, they don't have to pay. They must be somewhere now, and you have a good idea where." },
          { text: "The wind blows them out.", ok: false, result: "Always one minute before the bell? No: he knows exactly how long half a can lasts. In that one dark minute six people put on six noses and walk out with the clowns. If they aren't in their seats at the bell, they don't have to pay. They must be somewhere now, and you have a good idea where." },
        ] },
      { type: "fight", at: "carousel", foes: [doll], go: "Look under the Stopped Carousel", text: "There is a doll in a white dress sitting on one of the wooden horses. You walk round the carousel, and she is on another horse. You didn't hear anything. You close your eyes for a moment, because of the dust. When you open them, she is on your shoulder.", won: "The doll falls apart into cotton and one very old tooth. Under the wooden floor somebody whispers: “Has it gone?” and somebody else whispers: “Shh!”" },
      { type: "choose", at: "carousel", save: "seats", go: "Lift the wooden floor", npc: PIM,
        text: [`You lift a board. Under the carousel there is a room with lamps, soup and about forty people in clown coats. They all look at you. A thin boy stands up in front of them, with his arms open.

“If they had stayed in their seats, they would be paying now,” says Pim Tallow. “Do you know what they have to pay with? That lady owes ‘the sound of her mother's voice’. He owes ‘last summer’. Nobody can pay that!

“I can hide them until the fair moves. But if you tell anybody, it's finished.”

The fair has promised a good reward to the person who finds them.`,
        `You lift one of the boards of the floor. There is a room under it, with lamps and a smell of soup, and about forty people in clown coats who are looking up at you. A thin boy stands in front of them.

“If they had been in their seats when the bell rang, they would have had to pay,” says Pim Tallow. “And do you know how? That lady owes the sound of her mother's voice. That man owes last summer.

“I only have to hide them until the fair moves away. But if you tell, it is all finished.”

You remember that the fair will give a big reward to the person who finds them.`,
          `You prise up a board. There's a cellar underneath, with lamplight and a smell of soup, and some forty people in borrowed clown coats, all looking up. A skinny boy puts himself in front of them and spreads his arms.

“If they'd been sat there when that bell went, they'd have had to pay,” says Pim Tallow. “You know what with? That lady there owes them the sound of her mother's voice. He owes them last summer. Who's got change for that?

“I only have to keep them hidden till the fair moves on. But if you tell, that's that.”

You remember that the fair is offering rather a handsome reward.`],
        question: "What do you do?",
        choices: [
          { id: "keep", text: "Put the board back. You haven't seen anything.", result: "“There's nothing there,” you tell the fair. “Only an old carousel.” That night the lamps go out a minute early, as usual. You notice that somebody has put a red nose in your pocket, with a note: “If you ever need an audience.”", gift: { items: ["aegis"] } },
          { id: "report", text: "Tell the fair. A debt is a debt.", result: "They pay you at once, and they thank you with many beautiful words. In the evening all the seats are full, right up to the last bell. You leave before it rings. Pim Tallow is lighting the lamps, one after another, and he doesn't look up.", gift: { shards: 9 } },
        ] },
    ],
    epilogueOn: "seats",
    epilogue: { keep: "The illusionist has been told that you cleared her name. She has sent you a rabbit. It was gone when you opened the box.", report: "The illusionist's name is clean, and so are the coats. There are no more empty seats in the Big Top." },
    reward: { xp: 185, shards: 7, items: ["scroll", "amulet"], piece: "fair_stub", best: ["potion"] },
  },

  m08_4: {
    code: "M08-4", bestAt: 6, title: "Paid in Full", kind: "The impossible bills", minutes: 15, after: ["m08_1", "m08_2", "m08_3"],
    about: "Families who have never been to the fair are getting impossible bills. Find out who is collecting.",
    intro: [`Hunter,

This morning I got a bill. It says that I owe “one Sunday from my childhood”. I have never been to that fair in my life.

I'm not the only one. All over the valley people are opening letters like this. A baker owes the smell of his bread. A little girl owes her next three birthdays.

And they are paying. The baker's bread doesn't smell of anything any more.

So now it is serious. Somebody at Hollow Penny is collecting, and it isn't any of the people that you have met: they owe him too.

Speak to the people at the gate. Then find the very first contract of that fair. If you know how it all began, perhaps you can end it.`,
      `Hunter,

I received a bill this morning, a paper that says what you must pay. It says that I owe “one Sunday from my childhood, with good weather”. I have never been to that fair.

I am not the only one. A baker has been asked for the smell of his bread, and a little girl for her next three birthdays.

The worst thing is that people are paying. I went to the bakery, and the bread there has no smell at all.

So somebody at Hollow Penny is collecting these debts, and I don't think that it is anybody whom you have met, because all of them owe him something too.

Start with the people at the gate. Then find the very first contract of the fair. If it started with a piece of writing, it can also end with one.`,
          `Hunter,

A bill came for me this morning. According to this I owe “one Sunday, from childhood, fine weather”. I've never set foot in that fair in my life.

I'm by no means alone. They're landing on doormats the length of the valley. A baker's being asked for the smell of his bread, a small girl for her next three birthdays.

What worries me is that they're being paid. I went by the bakery. There's bread in the window, and you might as well be sniffing a brick.

So it's serious now. Somebody at Hollow Penny is doing the collecting, and I don't believe that it's anybody you've met, because as far as I can make out they're all in debt to him themselves.

Start with the people at the gate. Then get hold of the very first contract, the one the fair was founded on. Whatever began this in writing can be ended the same way.`],
    steps: [
      { type: "read", at: "crooked_gate", title: "The bills", prop: "ui_read", go: "Look at the bills at the Crooked Gate",
        text: [`A crowd is waiting at the gate with letters in their hands. You read some of them:

TO THE BAKER: the smell of your bread. If you don't pay by Friday, it will be the taste as well.
TO MISS WREN, AGED 7: your next three birthdays, unless you can show us something new.
TO THE FARMER: the first snow. It wasn't as good as the snow of thirty years ago.

They are all signed: “From the front row.”`,
        `A crowd is standing at the gate with letters in their hands. Some of them let you read theirs.

“To the baker: you owe the smell of your bread. If you don't pay by Friday, you will owe the taste too.”
“To Miss Wren, aged seven: you owe your next three birthdays, unless you can show us something new.”
“To the farmer: you owe this year's first snow. It is not as good as the snow of thirty years ago, but it will have to do.”

None of the letters has a name. At the bottom they only say “From the front row.”`,
          `There's a crowd at the gate, all holding letters. A few of them let you look.

“To the baker: the smell of your bread. Failing payment by Friday, the taste of it.”
“To Miss Wren, aged seven: your next three birthdays, unless you can show us something we haven't seen.”
“To the farmer: this year's first snow. Not a patch on the snow of thirty years ago, but it will have to do.”

There's no name on any of them. All it says at the bottom is “From the front row.”`],
        question: "What do you learn about the person who collects?",
        choices: [
          { text: "He watches the shows, he is bored, and he remembers things from thirty years ago.", ok: true, result: "“It wasn't as good as thirty years ago.” So he remembers it very well. You keep that sentence. It may be worth more than all the bills. Now, the first contract: Mercer Pledge must have it." },
          { text: "He is poor, and he needs money.", ok: false, result: "He never asks for money! He asks for smells, birthdays and snow, and he compares them with thirty years ago. So he watches, he is bored, and he remembers. You keep that. Now, the first contract: Mercer Pledge must have it." },
          { text: "He has a very bad memory.", ok: false, result: "It is the opposite: “not as good as the snow of thirty years ago”. He remembers it very well. You keep that sentence. It may be worth more than all the bills. Now, the first contract: Mercer Pledge must have it." },
        ] },
      { type: "read", at: "pledge_office", flag: "clause", title: "The first contract", npc: { name: "Mercer Pledge, of Pledge & Daughters", sprite: "npc_mercer" }, go: "Read the first contract at Pledge & Daughters",
        text: [`Mercer Pledge opens the oldest drawer. His hands are shaking. “I shouldn't,” he says. “But I got a bill too. It says: ‘Your daughters' names’.”

THE FIRST CONTRACT
“The Patron gives the Fair one penny. The Fair will belong to the Patron for ever, UNLESS he sees one show that he can't forget. If he ever sees it, the Fair is free, and nobody owes him anything.
Only the Patron can say if he has forgotten.”

“He says that he forgets every show,” says Mercer. “Every night, for thirty years.”`,
        `Mercer Pledge opens his oldest drawer. “I should not do this,” he says, “but I have had a bill too. It asks for the names of my daughters.”

“The Patron lends the fair one penny. In return, the fair is his for ever, unless he sees one show that he cannot forget. Then the fair is free and all debts are finished. Only the Patron can say if he has forgotten it.” The Patron is the man who gave the money.

“And he says that he has forgotten,” says Mercer. “Every night for thirty years.”`,
          `Mercer Pledge unlocks the oldest of the drawers. It takes him three tries. “I really oughtn't to,” he says. “Only I've had one myself. It wants my daughters' names.”

“The Patron advances the Fair one penny. In return the Fair is his in perpetuity, unless he should see one show that he cannot forget, in which event the Fair goes free and all debts are cancelled. The Patron shall be the sole judge of whether he has forgotten.”

“And he says he has,” says Mercer. “Every night, for the last thirty years. ‘Charming,’ he says. ‘It's gone already.’”`],
        question: "What would make the fair free?",
        choices: [
          { text: "Showing that he remembers one of the shows.", ok: true, result: "If he remembers one, the fair is free, and every bill is only paper. “But he will never admit it,” says Mercer. No. But perhaps he has already done it, without noticing. The Honest Scale can tell you what a promise like that is worth." },
          { text: "Giving him back his penny.", ok: false, result: "The contract doesn't say anything about giving it back! It says: UNLESS he sees a show that he can't forget. “Please, read it again some time,” says Mercer. You can come back for it. The Honest Scale can tell you what a promise like that is worth." },
          { text: "Making him forget everything.", ok: false, result: "It is the opposite: the fair is free if he CAN'T forget. “Please, read it again some time,” says Mercer. You can come back for it. The Honest Scale can tell you what a promise like that is worth." },
        ] },
      { type: "fight", at: "honest_scale", foes: [imp], go: "Weigh the contract on the Honest Scale", text: "You put the contract on one side of the scale. A small white devil is already sitting on the other side, with a bag of fingers. “If you put that down,” it says, “I'll only take two.” It opens the bag, to show you that there is still room.", won: "The imp drops its bag and jumps down into the dark. Without it on the other side, the scale moves. You look at the number: ZERO. If only the person who collects can say that you have paid, then the promise weighs nothing. The keeper takes off his hat. The programmes of all the shows are in the Big Top." },
      { type: "read", at: "big_top", flag: "acts", title: "Thirty years of programmes", prop: "ui_match", go: "Look at the old programmes in the Big Top",
        text: [`Behind the curtain there is a box with every programme for thirty years. On each one there is a note, in the same beautiful handwriting:

YEAR 1: “The girl with the moon. She dropped it and laughed. Charming. Forgotten.”
YEAR 9: “The dogs. Ask them to do it like in year 4. Forgotten.”
YEAR 22: “A new girl with a moon. The first one laughed better. Forgotten.”
YEAR 30: “If only somebody dropped it again.”`,
        `Behind the curtain there is a large box with the programme, the list of acts, of every show since the fair began. On the back of each one there are a few lines in very beautiful writing:

Year one. “A girl with a paper moon. She dropped it and started to laugh. Very nice. I have forgotten it.”
Year nine. “The dogs again. Can they do it as they did in year four? Forgotten.”
Year twenty-two. “Another girl with another moon. She does not laugh like the first one. Forgotten.”
Year thirty. “If only somebody would drop it again.”`,
          `Behind the curtain there's a trunk with a copy of every programme since the fair began. On the back of each there's a line or two, always in the same exquisite handwriting:

Year one. “A girl with a paper moon. Dropped it, and burst out laughing. Charming. Quite forgotten.”
Year nine. “The dogs again. Ask if they'd do it the way they did in year four. Forgotten.”
Year twenty-two. “Another girl, another moon. Hasn't the first one's laugh. Forgotten.”
Year thirty. There's no act mentioned at all. “If only somebody would drop it again.”`],
        question: "Which show has he never forgotten?",
        choices: [
          { text: "The girl with the moon, in the first year.", ok: true, result: "He has written about it for thirty years! So the debt was paid on the very first night. You put the programmes back in order, and you say the names of the acts to yourself, one after another, until you know them. Now you know what to say to him. You only need to see his face." },
          { text: "The dogs, in year four.", ok: false, result: "He remembers those too, but there is one that he can't leave alone: the girl who dropped the moon, on the first night. The box falls over, and thirty years are all over the floor. You can come back and put them in order. Now you only need to see his face." },
          { text: "None: it says “forgotten” on all of them.", ok: false, result: "He writes “forgotten”, and then he describes them! There is one that he can't leave alone: the girl who dropped the moon, on the first night. The box falls over, and thirty years are all over the floor. You can come back and put them in order. Now you only need to see his face." },
        ] },
      { type: "choose", at: "unlit_ring", go: "Look into the Unlit Ring", title: "The front row", prop: "lantern_out",
        text: [`There isn't one lamp here. You wait until your eyes get used to it.

There is sand, and one chair in the front row. Somebody is sitting in it with one leg over the other. You see white gloves, a tall hat, and two horns as yellow as butter.

A small dog is walking on its back legs in the ring. It is very tired.

“Charming,” says the voice. “I've forgotten it already.” The gloves clap, three times. “AGAIN.”

The dog looks at you.`,
        `There are no lamps here, so you wait until your eyes can see in the dark.

There is sand, and one chair at the front. Somebody is sitting in it with his legs crossed. Little by little you see white gloves, a tall hat and two yellow horns that come up through it.

A small dog is walking on its back legs in the ring. It has clearly been doing that for a long time.

“Very nice,” says a soft, deep voice. “But I have already forgotten it.” The white gloves clap three times. “Again.”

The dog looks at you.`,
          `There isn't a lamp lit in the place. You stand still until your eyes have got used to it.

Sand. A single chair in the front row. Somebody's sitting in it with one leg crossed over the other, and by degrees you make out a pair of white gloves, a tall hat, and, coming up through the brim of it, two horns the colour of butter.

In the ring a small dog is walking on its hind legs. It's plainly been doing so for some time.

“Charming,” says a voice like good velvet. “Gone already, I'm afraid.” The gloves come together, three times, not loudly. “Again.”

The dog looks at you.`],
        question: "You have found who collects the debts. What now?",
        choices: [
          { text: "Pick up the dog and leave.", result: "“Oh!” says the voice behind you. “Now, that was new.” The three claps follow you all the way to the lights. You have a dog under your arm, and you know who he is. Get ready, and come back when you feel strong enough." },
          { text: "“How did the girl with the moon laugh?”", result: "“Like a cup falling down the st…” says the voice, and it stops. It is quiet for a long time. “I don't know what you mean,” it says then. But you have heard it, and he knows that you have. Get ready, and come back when you feel strong enough." },
        ] },
    ],
    reward: { xp: 265, shards: 12, items: ["potion", "aegis"], piece: "fair_mantle", best: ["amulet"] },
  },

  // Solo toca cuando la última misión ha dejado algo pendiente en la pista.
  m08_5: {
    code: "M08-X", hunt: true, title: "The Last Bell", kind: "Boss hunt", minutes: 15, after: ["m08_4"], bestAt: 9,
    about: "Go back to the Unlit Ring and close the account.",
    intro: [`Hunter,

The bills are still coming. I got a second one yesterday. It wants the end of my favourite song.

You know who sends them, and you know where he sits. There is nothing to find out this time. Go from the gate to the Unlit Ring, and go in when you are ready.

If something was missing the last time, you can still look for it on the way. When you arrive, you will see a list of what helps you and what you don't have.

Take potions. Good luck.`,
      `Hunter,

The bills are still arriving. Yesterday's asked for the end of my favourite song, and now I can't get past the middle of it.

You know who sends them and where he sits, so this time there is nothing to investigate. Walk from the gate to the Unlit Ring, the dark circle of sand, and go in when you feel ready.

If there was something that you didn't manage to do last time, you can still do it on the way. When you arrive, you will see a list of the things that will help you and the things that you don't have.

Take some potions with you, and good luck.`,
          `Hunter,

They're still coming. Yesterday's wanted the end of my favourite song, and I'm sorry to say that I've been humming it ever since and can't get past the middle.

You know who's sending them, and you know where he sits, so there's nothing left to find out. Make your way from the gate to the Unlit Ring, and go in when you feel ready.

If there was anything you had to do without last time, it's still out there and worth a detour. When you arrive you'll see a list of what you have on your side and what you're missing.

Take potions. And good luck.`],
    steps: [{ type: "lair", at: "unlit_ring", go: "Go to the Unlit Ring and close the account" }],
    reward: { xp: 230, shards: 11, items: ["potion", "amulet"] },
  },
};

// Sucesos de los puntos de la feria. Acertar da el premio; fallar cuesta algo de vida.
export const FAIR_EVENTS = [
  { title: "Guess your weight", npc: "npc_pim", prize: { shards: 3 },
    text: ["A man at a small table says: “If I guess your name, you give me three shards. If I don't, I give YOU three.” Then he says: “First, sign here, with your full name.”",
      "A man at a small table wants to make a bet. “If I can tell you your name, you give me three shards. If I can't, I give you three. But first you have to write your full name here.”",
          "A man at a folding table offers you a bet. “If I can tell you your name, it's three shards to me. If I can't, it's three to you. I'll just need a signature first. Full name, please.”"],
    question: "What do you do?",
    choices: [{ text: "You sign with somebody else's name.", ok: true, result: "“Your name is… Major Tenpenny!” he says proudly. It isn't. He pays you, and he looks at the pen as if it had betrayed him." },
      { text: "You sign with your name.", ok: false, result: "He guesses it. He is delighted. He throws his arms in the air and hits you on the nose." },
      { text: "You refuse, unless he signs first.", ok: false, result: "He signs. Then he waits. Neither of you knows what happens next, and in the end the table falls on your foot." }] },
  { title: "The fortune in the cup", npc: "fortune_teller", prize: { items: ["potion"] },
    text: ["An old woman gives you a cup. “If you drink it, you'll feel better,” she says. “If you don't, you'll wonder about it all your life.” It smells of mint.",
      "An old woman is holding a cup. “If you drink it, you will feel better,” she says. “If you don't, you will always wonder what it was.”",
          "An old woman holds out a cup. “Drink it and you'll feel the better for it,” she says. “Leave it and you'll be wondering till the day you die. Tuesday,” she adds, but not to you."],
    question: "What do you do?",
    choices: [{ text: "“I'll drink it if you do.”", ok: true, result: "She laughs, and she takes a big drink. So do you. It really is mint. She gives you a bottle of it: nobody has ever asked her to share." },
      { text: "You drink it all at once.", ok: false, result: "It was tea. It was also extremely hot." },
      { text: "You pour it on the ground.", ok: false, result: "“That was my tea,” she says. She hits you with the spoon. She had predicted that." }] },
  { title: "The mirror maze", prop: "ui_match", prize: { items: ["scroll"] },
    text: ["There are three doors in the mirrors. A sign says: “If a door is closed, don't open it. If it is open, don't trust it. If there isn't a door, go through.”",
      "You are in a room full of mirrors. There are two doors, one closed and one a little open, and a sign: “If a door is closed, leave it closed. If a door is open, ask yourself why. If you can't see any door, you are nearly out.”",
          "You've wandered into a hall of mirrors. There are two doors, one shut and one ajar, and a sign: “If it's shut, leave it shut. If it's open, ask yourself why. Unless you can see a door, you're nearly out.”"],
    question: "Which way do you go?",
    choices: [{ text: "Where there isn't a door.", ok: true, result: "You put your hand out, and the last mirror is only a curtain. Behind it somebody has forgotten a scroll." },
      { text: "Through the open door.", ok: false, result: "You meet somebody very tired, with mud on their face. You say sorry. So do they. You both hit your heads." },
      { text: "Through the closed door.", ok: false, result: "It is a cupboard. There is a clown in it. He was having a rest, and he isn't funny when he is woken up." }] },
  { title: "Half price", npc: "npc_tobin", prize: { shards: 3 },
    text: ["A boy sells apples. “One shard each,” he says. “If you buy two, the second one is free. If you buy none, I'll cry.” You have one shard.",
      "“Apples, one shard each!” shouts a boy. “Buy one and get one free. If you don't buy any, I will cry.” You have exactly one shard, and the woman behind you wants an apple too.",
          "“Apples, a shard apiece!” calls a boy. “Buy one, and there's another thrown in. Buy none, and I burst into tears.” You happen to have exactly one shard on you, and the woman behind you would like an apple too."],
    question: "What is the best deal?",
    choices: [{ text: "Buy one, get one free, and sell it to the woman behind you.", ok: true, result: "She gives you four shards, because she doesn't want to hear him cry. The boy watches how you do it, and he takes notes." },
      { text: "Buy none.", ok: false, result: "He begins to cry. It is the loudest noise that you have ever heard. Somebody throws an apple at you." },
      { text: "Ask for the free one only.", ok: false, result: "He thinks about it. Then he gives it to you, from a distance, quite hard." }] },
];
