// Zona 11: The Unlit Quays of Umberlack (sin DOM). El formato está explicado en world-data.js.
// Un texto puede ser una frase o dos versiones: [fácil (A1-B1), completa (B2-C2)]. Las opciones escritas de las charlas también: { easy, full }.

const WINNIE = {
  name: "Winnie Ruth, chestnut seller", sprite: "npc_winnie",
  persona: "She has sold hot chestnuts in Lantern Market for forty years and sees everything. Dry, warm, loves giving her opinion. She has seen the tall man with two cloaks on five nights. He always comes ten minutes before a street goes dark. He never touches a lamp. He writes in a small notebook and looks frightened. He wears the boots of the Night Watch. Last night he asked her the way to the Old Ropewalk, through Hush Alley. She thinks that he can't be a thief: he pays twice by mistake. She likes people to reason with must, might and can't. She answers exactly what she is asked.",
};
const THORA = {
  name: "Thora Tenter, locksmith", sprite: "npc_thora",
  persona: "The best locksmith in Umberlack, in Pawnbrokers' Row. Big hands, few words, proud of her trade. She looks at the master key that Edmund Locke had in his hand: it is a copy, two or three days old, badly made, with soap in the teeth, because somebody pressed the real key into a bar of soap to copy it. It would never have opened a lamp. She didn't make it. A young man with oil on his sleeves came last week and asked how long soap keeps a shape: Silvan Sloe, the lamplighter's apprentice. She thought that he was joking. She answers exactly what she is asked.",
};
const EDWINA = {
  name: "Edwina Stroud, clerk of the court", sprite: "npc_edwina",
  persona: "The clerk of the Tide Court. Fast, exact, always out of breath. Tonight they judge Magnus Threlkeld, who collects money for the canal gang and breaks fingers. The box with the evidence has disappeared from the House of the Watch. In it there were three things: a pair of false dice, an account book with the names of the people who paid, and a signed receipt. Without evidence he will go free. The trial ends when the sea reaches the third step and the bell rings. She answers exactly what she is asked.",
};
const PYM = {
  name: "Alban Pym, pawnbroker", sprite: "npc_pym",
  persona: "A pawnbroker with a velvet jacket and a very bad memory, which gets better with money. He has the loaded dice of Magnus Threlkeld in his window: somebody sold them to him that morning. He asks for ten shards. He goes down if the player reasons with him: the dice must have been stolen, they always show six, nobody else would buy them. He likes a good haggle more than he likes the money. He never says who sold them: a coat, he says, with nobody interesting in it. He answers exactly what he is asked.",
};
const LINUS = { name: "Linus Marrable, of the Night Watch", sprite: "npc_linus" };
const SILVAN = { name: "Silvan Sloe, apprentice", sprite: "npc_silvan" };
const ADA = { name: "Captain Ada Brandreth", sprite: "npc_ada" };

// ---------------------------------------------------------------- semijefes y boss
export const NINEWICKS = { name: "Old Nine-Wicks", sprite: "boss_ninewicks", trait: "leech" };
export const HUSHABYE = { name: "Madam Hushabye", sprite: "boss_hushabye", trait: "fierce" };
const CRAKE = {
  name: "Mrs Dulcie Crake", sprite: "boss_crake", hp: 450, atk: 31,
  phases: [{ at: 1, shell: 0.55 }, { at: 0.67, flood: 0.08, text: "All the sleeves open at the same time, and fog pours out of them. It fills the stairs. You can't see your own hands, but she can.", dry: "All the sleeves open, and fog pours out of them. Then, far above, the horn sounds: three short, one long. The fog turns round and goes home, like a dog that has heard its name." }, { at: 0.34 }],
  floodText: "Fog fills the cellar", stunText: "Linus Marrable opens both his cloaks. There is a lamp under each of them. She covers her small face with two hundred sleeves.",
  rage: { at: 0.34, topics: [], text: "“I was always so polite,” says the little face, high up near the ceiling. “I always said good evening. And not one of you ever looked.” Every sleeve in the room makes a fist." },
  finishers: ["must have + participle", "can't have + participle", "might have + participle"],
  mood: { silvan: { law: { hp: 0.9 }, spy: { atk: 0.9 } } },
};

const FOES = {
  cutthroat: ["Hush Alley Cutthroat", "hush_cutthroat", "fierce"], docker: ["Half-Ogre Docker", "halfogre_docker", "tough"], constable: ["Corrupt Guard", "corrupt_constable", "armoured"], digger: ["Resurrection Man", "resurrection_man"],
  rats: ["Sewer Rat Pack", "rat_pack"], springheel: ["Spring-Heeled Fiend", "springheel", "fierce"], mary: ["Red Mary", "red_mary", "leech"], eel: ["Giant Canal Eel", "canal_eel", "tough"],
  passenger: ["Vanishing Passenger", "vanishing_passenger"], banshee: ["Quayside Banshee", "quay_banshee", "leech"],
};
const { cutthroat, docker, constable, digger, rats, springheel, mary, eel, passenger, banshee } = FOES;

export const UMBER = {
  name: "The Unlit Quays of Umberlack", dungeon: "crypt", level: 14, map: "img/world-umber.png", theme: "crypt", start: "ferry_steps",
  intro: "A harbour town where the fog stays out of any street that has a lamp burning in it. Every night one more street goes dark, and in the morning something is missing, or somebody. The Night Watch always arrives five minutes late.",
  points: {
    ferry_steps: { name: "The Ferry Steps", icon: "ui_home", x: 49.5, y: 87, text: "The last ferry of the night is tied up here. It is always the last one, whatever the time is." },
    lantern_market: { name: "Lantern Market", icon: "lantern", x: 49.5, y: 46.5, daily: true, foes: [constable, mary], text: "A night market on an island in the canals. They sell lamps, chestnuts and other people's business.",
      later: [["silvan", "law", "A night market on an island in the canals. A new boy fills the lamps now. He does it with everybody watching."], ["silvan", "spy", "A night market on an island in the canals. A young lamplighter nods at you, and then pretends that he hasn't."]] },
    inquiry_house: { name: "The House of the Watch", icon: "ui_read", x: 20.8, y: 47.5, daily: true, foes: [digger], text: "The house of the Night Watch, who protect the town, with a big eye over the door. At the entrance a kind little old lady takes your wet coat." },
    boarding_house: { name: "Arkwell's Inn", icon: "door", x: 79.4, y: 47.5, daily: true, foes: [rats], text: "A tall, narrow house that leans over the water. There are twenty-six rules on the door, and four of them are about soup." },
    tallow_works: { name: "The Tallow Works", icon: "gate_forge", x: 79.4, y: 79, daily: true, foes: [springheel, rats], text: "The workshop that makes the oil for the lamps. You can smell it before you see it, and for a week afterwards." },
    hush_alley: { name: "Hush Alley", icon: "ui_mistakes", x: 20.3, y: 79, daily: true, foes: [cutthroat, mary], text: "An alley without any echo. You drop a coin, and you never hear it land." },
    ropewalk: { name: "The Old Ropewalk", icon: "ui_mistakes", x: 74.2, y: 16.6, daily: true, foes: [cutthroat, passenger], text: "A wooden hall, very long and very narrow, where they used to make ropes for ships. Your steps arrive before you do." },
    eel_canal: { name: "Eel Canal", icon: "well", x: 30, y: 65.5, daily: true, foes: [eel, docker], text: "Green water, slow boats, and warehouses with locks that are much too new for them." },
    foghorn_tower: { name: "The Foghorn Tower", icon: "ui_mistakes", x: 90.9, y: 21, daily: true, foes: [springheel, banshee], text: "A white tower with a great horn that warns the ships. When it sounds, all the windows in Umberlack say “brrr”." },
    pawn_row: { name: "Pawnbrokers' Row", icon: "gold", x: 18.2, y: 19, daily: true, foes: [digger, docker], text: "Shops that buy anything and never ask a question. The signs say “NO QUESTIONS”, and they mean you.",
      later: [["receipt", "drop", "Shops that never ask a question. In one window there is a card: “Better prices for people who can count to six.”"], ["receipt", "show", "Shops that never ask a question. A large man goes from door to door collecting envelopes, and he waves at you."]] },
    tide_court: { name: "The Tide Court", icon: "ui_talk", x: 49.5, y: 14.5, daily: true, foes: [constable, banshee], text: "The court gives its sentences when the tide comes in. It keeps the speeches short." },
    sealed_stair: { name: "The Sealed Stair", icon: "trap", over: "shrine", x: 49.5, y: 31.3, lair: true, text: "Old stone stairs behind the court, closed with bricks. At night there is fog on them, and it is going up.",
      later: [["last", "publish", "Old stone stairs behind the court. The bricks have gone, and people stand in a line to read what was kept here."], ["last", "burn", "Old stone stairs behind the court. They smell of smoke. Somebody has hung up a lamp, and under it a name in brass."]] },
    quay_fork: { name: "The Wide Quay", x: 49.5, y: 76.6, fork: true, text: "An empty square of black stone. Eleven lamps, and ten of them are lit. You are fairly sure that it was eleven a minute ago." },
  },
  // Caminos: [de, a, puntos pequeños entre medias, trazado en píxeles del mapa de 384x512]. Donde hay canal se cruza por piedras o en barca.
  roads: [
    ["ferry_steps", "quay_fork", 0], ["ferry_steps", "hush_alley", 1, [[130, 446]]], ["quay_fork", "hush_alley", 0], ["quay_fork", "tallow_works", 1, [[262, 404]]], ["quay_fork", "lantern_market", 1], ["quay_fork", "eel_canal", 0],
    ["hush_alley", "eel_canal", 0], ["eel_canal", "inquiry_house", 0], ["inquiry_house", "lantern_market", 1], ["lantern_market", "boarding_house", 1], ["tallow_works", "boarding_house", 1, [[300, 320]]],
    ["inquiry_house", "pawn_row", 1, [[76, 165]]], ["boarding_house", "ropewalk", 1, [[292, 160]]], ["pawn_row", "tide_court", 1, [[128, 106]]], ["tide_court", "ropewalk", 1, [[238, 106]]], ["ropewalk", "foghorn_tower", 0], ["tide_court", "sealed_stair", 0],
  ],
  quests: ["m11_1", "m11_2", "m11_3", "m11_4", "m11_5"],
  elites: [
    { ...NINEWICKS, at: "foghorn_tower", text: "Somebody is coming down the tower with a slow, heavy step. He is a lamplighter, or he used to be: under the hat there is only bone. He carries nine lamps on a pole, and they burn black. He reaches out for yours. You can go back down the stairs, or you can keep your light." },
    { ...HUSHABYE, at: "eel_canal", text: "On the deck of a barge a lady in black is sitting with a cup of tea. She puts a finger to her lips. You realise that you can't hear the water, or your own breath. In her other hand there is a very long, very thin knife. You can walk away, and she won't follow. Or you can break the silence." },
  ],
  lair: { at: "sealed_stair", after: "m11_4", foe: CRAKE, power: 1.32, go: "Go down the Sealed Stair",
    pending: "The lamps of Umberlack aren't safe because of the person at",
    text: "The stairs go down to a cellar as long as a street, full of coats. There are thousands of them, each with a brass number. At the end, on a small chair, a kind old lady is sewing on a button. “Good evening, dear,” she says. “Have you come for yours?”",
    warning: "This fight is much harder than anything else in Umberlack, and almost nobody wins the first time. If you fall, you wake up in Vell.",
    prep: {
      name: { effect: "shell", at: "tallow_works", yes: "You know the name that nobody wrote down. When you say it aloud, the coats that protect her fall to the floor.", no: "Hundreds of coats stop every blow. In the old books of the Tallow Works there may be a word that reaches her.", again: "Look in the lamplighters' book again", text: "The old books of the lamplighters are still on their shelf. You look for the page that somebody has read so often that it is falling out.", won: "There it is. A street, a date and an empty line. And next to it, in very small letters, a name.", lost: "A shelf comes down on you: a hundred years of lamp oil, in twelve heavy books." },
      horn: { effect: "flood", at: "foghorn_tower", yes: "The keeper of the horn is waiting for your signal: three short, one long. The fog will have to leave.", no: "She can fill the cellar with fog. At the Foghorn Tower there is something that the fog obeys.", again: "Learn the signal again", text: "The card with the signals is still on the wall, under the great horn. You read it once more.", won: "Three short, one long: “Go home.” You tap it on the wall until your fingers know it.", lost: "You press the wrong handle. When you can hear again, it is a quarter of an hour later." },
      umbrella: { effect: "stun", when: ["umbrella", "confront"], yes: "Linus Marrable has come with you, with a lamp under each cloak. When she gets angry he'll open them, and she will lose a blow.", no: "You are alone. Linus Marrable is still walking about Umberlack with somebody else's messages in his coat." },
      silvan: { when: ["silvan", "law"], yes: "Silvan Sloe told the court everything, and nobody fills the lamps with sleeping oil now. She has lost her best helper, and she is weaker.", no: "Silvan Sloe still puts notes in her pockets, but now you write them. She is expecting you from the wrong side, so every blow hurts less." },
    },
    end: { save: "last", npc: { name: "Mrs Dulcie Crake", sprite: "boss_crake" },
      text: [`The fog goes out of the coats, one after another, and they lie down. In the middle there is only a very small old lady, with her hair coming down.

“Thirty years ago my brother went out to light his lamps,” she says, “and he didn't come home. I went to the House of the Watch. The man at the desk told me to wait. He gave me his wet coat to hold, and he went to lunch. He never wrote down the name. He never even asked for it.

“So I stood there with the coat. And I noticed something, dear. Nobody looks at the person who takes the coat.”

Behind her there are shelves up to the ceiling, full of paper. Thirty years of letters, debts and secrets, all copied out of pockets. The gangs are in there. So is everybody else.`,
      `The fog leaves the coats, and one after another they fall to the floor. In the middle there is only a very small old lady, with her hair coming down.

“Thirty years ago my brother went out one night to light his lamps,” she says, “and he never came home. So I went to the House of the Watch to ask for help. The man at the door told me to wait, and he gave me his wet coat to hold while he had his lunch. He never wrote down my brother's name. He didn't even ask me what it was.

“So I stood there, holding his coat. And then I noticed something, dear: nobody ever looks at the person who takes the coats.”

Behind her there are shelves up to the ceiling, full of paper. For thirty years she has been copying the letters, debts and secrets that she found in people's pockets. The secrets of the gangs are there, but so are everybody else's.`,
          `The fog drains out of the coats, and one after another they settle on the floor. What's left in the middle of them is a very small old lady with her hair coming down.

“My brother went out one night to light his lamps,” she says, “thirty years ago come March. He didn't come back. So I went round to the House of the Watch, and the gentleman at the desk said to wait, and handed me his wet coat while he had his lunch. He can't have been a bad man. But he never took down the name. It never crossed his mind to ask.

“And there I stood with this coat. And it came to me, dear, that in all my life nobody had once looked at the person who takes the coat.”

Behind her the shelves run up to the ceiling. It's paper, all of it: thirty years of letters and debts and small disgraces, copied out of other people's pockets. The gangs are in there. So, as far as you can see, is everyone else.`],
      question: "What do you do with the papers?",
      choices: [
        { id: "publish", text: "Open the doors. Let everybody read them.", result: "By Friday there isn't a gang left in Umberlack. There aren't many friendships either. The baker has read about the butcher, and the butcher about the baker's wife. But it is the first time in thirty years that nobody has anything to hide, and by spring they are almost used to it. Ada Brandreth opens a new case in a clean book. She writes the name of the missing man first.", gift: { shards: 16 } },
        { id: "burn", text: "Take out what names the gangs. Burn the rest.", result: "It burns for two days, and it is the best light that Umberlack has ever had. Three or four people who should be in prison sleep well that night. So do nine thousand who shouldn't. In the morning Ada Brandreth asks Mrs Crake for her brother's name, and she writes it down, and she asks how to spell it.", gift: { shards: 9, items: ["amulet"] } },
      ] },
  },
};

export const UMBER_QUESTS = {
  m11_1: {
    code: "M11-1", bestAt: 5, title: "The Man with Two Cloaks", kind: "Shadowing", minutes: 14,
    about: "A stranger appears in each street just before its lamps go out. Follow him, and find out why.",
    intro: [`Hunter,

In Umberlack the fog is dangerous. It doesn't enter a street if there is a lamp in it. But every night, all the lamps of one street go out, and the fog comes in. In the morning something has disappeared. Sometimes it is a person.

Captain Ada Brandreth has only one clue. People have seen the same man in every one of those streets, a few minutes before the dark. He is tall, he is nervous, and he always carries two cloaks.

He knows everybody in the Night Watch. He doesn't know you.

Take the ferry tonight. Find him, follow him, and don't let him see you. Then decide what he must be, what he might be and what he can't be. They aren't the same thing.`,
      `Hunter,

In the harbour town of Umberlack, the fog is dangerous, but it never enters a street where there is a lamp burning. The problem is that every night all the lamps of one street go out at the same time. In the morning something has always disappeared from that street. Sometimes it is a person.

The Night Watch protects the town, and its captain, Ada Brandreth, has only one clue. In each of those streets, a few minutes before the lamps went out, people saw the same man. He is tall and nervous, and he always carries two cloaks.

He knows everybody in the Watch, but he doesn't know you.

He usually arrives on the last ferry. Wait for him at the Ferry Steps, follow him, and don't let him see you. Then try to work out who he must be, who he might be and who he can't be.`,
          `Hunter,

You need to understand about the fog in Umberlack. It won't come into a street where there's a lamp burning. But every night, somewhere in the town, a whole street of lamps goes out at once, and by morning there's something missing. Now and then it's a person.

Captain Ada Brandreth has precisely one thing to go on. In every one of those streets, a few minutes before the dark, people have noticed the same man. Tall, nervous, and carrying two cloaks.

He knows every watchman she's got by sight. He doesn't know you.

He's thought to use the late ferry. Pick him out, follow him, and stay out of sight. After that you'll have to work out what he must be, what he might be, and what he can't possibly be. It's surprising how often people mix up the three.`],
    steps: [
      { type: "read", at: "ferry_steps", title: "The last ferry", prop: "ui_match", go: "Watch the passengers on the Ferry Steps",
        text: [`Four passengers get off the ferry. It is raining a little.

ONE: a woman with a big wet cloak and a cat.
TWO: a tall man in a wet cloak. There are two lines of water on the ground behind him. One comes from something under his arm.
THREE: a short man with two dry cloaks under his arm. They still have the price on them.
FOUR: a tall man without a cloak. He is as wet as a fish.

Ada Brandreth's note says: “Tall. Nervous. Two cloaks. He uses BOTH of them.”`,
        `It is raining a little, and four passengers get off the ferry.

The first is a woman with a big wet cloak and a cat in her arms. The second is a tall man in a wet cloak who keeps looking behind him. Strangely, he is leaving two lines of water on the ground, and one of them comes from something that he is hiding under his arm. The third is a short man who is carrying two dry cloaks, and both of them still have the price on them. The fourth is a tall man without a cloak, who is completely wet.

You read Captain Brandreth's note again: “Tall. Nervous. Two cloaks, and he uses them both.”`,
          `Four passengers come up the steps from the ferry, in a thin rain.

First, a woman in an enormous wet cloak with a cat inside it. Second, a tall man, also in a wet cloak, who keeps glancing over his shoulder; oddly enough, he's leaving two trails of drips, and one of them is coming from a bundle under his arm. Third, a short man with a pair of cloaks over his shoulder, both bone dry and with the price still on. Fourth, a tall man without so much as a hat, soaked to the skin.

You unfold Ada Brandreth's note. “Tall. Nervy. Two cloaks, and he's been known to use them both.”`],
        question: "Who is your man?",
        choices: [
          { text: "The second. He must have another wet cloak under his arm.", ok: true, result: "Two lines of water: two wet cloaks. He must be hiding one. The short man can't be him, and he must be a salesman. You let him walk ahead of you, towards the lights of Lantern Market." },
          { text: "The third. He's got two cloaks.", ok: false, result: "He is short, and the cloaks are dry and have prices on them: he must sell them. The second man is tall, and he leaves TWO lines of drops. He must have another cloak under his arm! You run after him, towards the lights of Lantern Market." },
          { text: "The fourth. He must have lost them.", ok: false, result: "He might have, but nothing shows it. Look at the second man: he is tall, and he leaves TWO lines of drops. He must have another cloak under his arm! You run after him, towards the lights of Lantern Market." },
        ] },
      { type: "talk", at: "lantern_market", npc: WINNIE, go: "Speak to Winnie Ruth at Lantern Market",
        scene: "In a night market. The player has just lost sight of the man with two cloaks, and asks Winnie Ruth, who sells chestnuts and sees everything, about him. They reason together about who he might be.",
        open: ["You lose him between two lamps. “If you're looking for the tall one,” says a woman with a hot pan, “buy some chestnuts first.”",
          "You lose him in the crowd. “If you're looking for the tall man,” says a woman who is selling hot chestnuts, “you should buy a bag of these first. Then people won't notice that you're following somebody.”",
          "You lose him somewhere between two stalls. “If it's the long thin one you're after,” says a woman with a pan of hot chestnuts, “you'd better buy a bag. You'll look less like somebody following somebody.”"],
        goals: [
          { id: "habit", text: "Ask what he does when he comes here", rule: "The player has asked what the man does, when he comes or how often she has seen him." },
          { id: "guess", text: "Say what you think he must, might or can't be", rule: "The player has made a deduction about the man, for example that he must be a watchman, might be a thief or can't be a lamplighter." },
          { id: "where", text: "Ask where he went", rule: "The player has asked where the man went or where he was going." },
        ],
        script: [
          { say: ["“Five nights I've seen him. Always the same.”", "“I'm Winnie Ruth, and I see everything from here. That man has come to the market five nights in a row, and he always does the same thing.”",
          "“Five nights running, he's been. Regular as the drains.”"], options: {
            easy: [
              { text: "“What does he do when he comes here?”", ok: true, why: "“What does he do”: a habit, in the present simple." },
              { text: "“What does he when he comes here?”", ok: false, why: "You need the main verb too: “What does he do…?”" },
              { text: "“What is he doing when he comes here?”", ok: false, why: "For a habit, present simple: “What does he do…?”" }],
            mid: [
              { text: "“What does he usually do when he's here?”", ok: true, why: "“Usually” goes between the subject and the main verb." },
              { text: "“What does he use to do when he's here?”", ok: false, why: "“Used to” is only for the past. For a habit now: “What does he usually do?”" },
              { text: "“What he usually does when he's here?”", ok: false, why: "The question needs “does” before the subject: “What does he usually do?”" }],
            full: [
              { text: "“What does he tend to get up to when he's here?”", ok: true, why: "“Get up to” something: do something, probably something you shouldn't." },
              { text: "“What does he tend to get up when he's here?”", ok: false, why: "“Get up” is what you do in the morning. “Get up to” something." },
              { text: "“What does he use to do when he's here?”", ok: false, why: "“Used to” is only for the past. For now, “tend to” or “usually”." }] } },
          { say: ["“He comes ten minutes before the dark. He never has a lamp. He looks at the lamps, he writes in a little book, and his hands shake. And his boots! Black, heavy, very clean.”", "“He arrives ten minutes before the lamps go out. He never touches them. He only looks at them, writes something in a little book, and shakes with fear. And have you seen his boots? They are black and heavy, and he cleans them every day. Only one kind of person in this town wears boots like that.”",
          "“Turns up ten minutes before the lamps go. Never carries one himself, never lays a finger on one. Just stares at them, writes in a little book and shakes like a wet dog. Nice boots, mind you. Black, thick soles, polished every day. You only see boots like that on one sort of person.”"], options: {
            easy: [
              { text: "“Those are the boots of the Night Watch. He must be a watchman!”", ok: true, why: "“Must be”: you are almost sure, and you have a reason." },
              { text: "“Those are the boots of the Night Watch. He must to be a watchman!”", ok: false, why: "After “must”, no “to”: “He must be a detective!”" },
              { text: "“Those are the boots of the Night Watch. He can't be a watchman!”", ok: false, why: "The grammar is perfect, but “can't be” is the opposite: “He MUST be a detective.”" }],
            mid: [
              { text: "“The Night Watch! Then he can't be the one who puts out the lamps.”", ok: true, why: "“Can't be”: you are sure that it isn't true." },
              { text: "“The Night Watch! Then he mustn't be the one who puts out the lamps.”", ok: false, why: "When you are sure that something isn't true: “can't be”, not “mustn't be”." },
              { text: "“The Night Watch! Then he can't to be the one who puts out the lamps.”", ok: false, why: "After “can't”, no “to”: “can't be”." }],
            full: [
              { text: "“Then he can't have been putting them out. He must have been keeping watch.”", ok: true, why: "“Can't have been” and “must have been” + -ing: two deductions about the past." },
              { text: "“Then he mustn't have been putting them out. He must have been keeping watch.”", ok: false, why: "The opposite of “must have” is “can't have”: “He can't have been putting them out.”" },
              { text: "“Then he can't had been putting them out. He must had been keeping watch.”", ok: false, why: "After a modal, always “have”, never “had”." }] } },
          { say: ["“That's what I think. And he always pays me twice, by mistake. A thief? Never!”", "“That's what I think. If he belongs to the Watch, he must be looking for the person who does it. Besides, he is so nervous that he has paid me twice for the same bag of chestnuts. He would be a terrible thief!”",
          "“That's my feeling too. Besides which, he's so jumpy that he's paid me twice for the same bag, three nights out of the five. If that's a thief, he's in the wrong job.”"], options: {
            easy: [
              { text: "“Do you know where he went?”", ok: true, why: "Inside another question, normal order: “where he went”." },
              { text: "“Do you know where did he go?”", ok: false, why: "Inside another question there is no “did”: “where he went”." },
              { text: "“Do you know where he goed?”", ok: false, why: "“Go, went, gone”." }],
            mid: [
              { text: "“Did you see which way he went?”", ok: true, why: "After “did you see”, an indirect question: normal word order." },
              { text: "“Did you see which way did he go?”", ok: false, why: "In an indirect question, no second “did”: “which way he went”." },
              { text: "“Did you saw which way he went?”", ok: false, why: "After “did”, the simple verb: “see”." }],
            full: [
              { text: "“I don't suppose you noticed which way he was heading?”", ok: true, why: "“Head” somewhere: go in that direction. And a polite negative to ask." },
              { text: "“I don't suppose you noticed which way was he heading?”", ok: false, why: "Indirect question: “which way he was heading”." },
              { text: "“I don't suppose you noticed which way he was directing?”", ok: false, why: "“Dirigirse a” is “head” or “be heading”." }] } },
        ],
        end: ["“Hush Alley,” says Winnie Ruth. “He asked me the way to the Old Ropewalk. I told him to go round. He didn't go round.” She gives you a second bag of chestnuts. “Give him this one,” she says. “He's paid for it.”",
          "“He went down Hush Alley,” says Winnie Ruth. “He asked me the way to the Old Ropewalk. I told him to go another way, because that alley is dangerous, but he didn't listen.” She gives you a second bag of chestnuts. “This one is for him,” she says. “He has already paid for it.”",
          "“Hush Alley,” says Winnie Ruth. “He was asking after the Old Ropewalk, so I told him to go round the long way. I might as well have told the cat.” She puts a second bag into your hand. “That one's his,” she says. “He's paid for it. Twice.”"],
        fail: "“You what, love?” says Winnie Ruth, and she turns a chestnut over. “Say it again, and say it as if you'd thought about it.”" },
      { type: "fight", at: "hush_alley", foes: [cutthroat], go: "Follow him through Hush Alley", text: "He is thirty steps ahead of you. You can't hear him, and you can't hear yourself. You can't hear the person behind you either, but you see a second shadow on the wall next to yours, and it has something in its hand.", won: "He falls without a sound. Everything here happens without a sound. Your man hasn't noticed. He has gone up some steps at the back, and through a long, narrow door: the Old Ropewalk. You keep the chestnuts warm." },
      { type: "read", at: "ropewalk", title: "What he dropped", prop: "ui_read", go: "See what the man has dropped in the Old Ropewalk",
        text: [`He takes out a handkerchief to dry his face, and a piece of paper falls from the pocket of his cloak. He doesn't notice. When he has gone on, you pick it up:

“TONIGHT: THE FOGHORN TOWER ROAD. ELEVEN O'CLOCK. PUT THEM ALL OUT.”

The paper smells of lavender. The letters are small and very tidy.

On the floor there is also a page from his notebook. The letters are huge and crooked: “Who DOES it?? How do they always know where we aren't??”`,
        `The man takes out a handkerchief to dry his face, and a piece of paper falls out of the pocket of his cloak. He walks on without noticing it. You wait for a moment and pick it up:

“Tonight, the road to the Foghorn Tower. Eleven o'clock. Put out all the lamps.”

The handwriting is small and very tidy, and the paper smells of lavender flowers.

A little further on, you find a page from the man's own notebook. The letters are huge and untidy: “WHO is doing this? And how do they always know where we are NOT going to be?”`,
          `He stops to mop his face, and as he pulls out his handkerchief a slip of paper comes with it and flutters to the floor. He walks on. You give him a moment and pick it up.

“Tonight, the road to the Foghorn Tower. Eleven sharp. All of them out.”

It's in a tiny, tidy hand, and it smells faintly of lavender. A little further on there's a page torn from a notebook, covered in an enormous scrawl. “WHO is doing it? And how is it they always know where we're NOT going to be?”`],
        question: "What do you think has happened?",
        choices: [
          { text: "Somebody must have put the order in his pocket.", ok: true, result: "Two hands, two people. He can't have written the order, and he might not even know that it is there. He is carrying messages for the very people that he is looking for. You run up the road to the Foghorn Tower. It is five to eleven." },
          { text: "He must have written the order himself.", ok: false, result: "Look at the letters: small and tidy, then huge and crooked. He can't have written both. Somebody must have put the order in his pocket, and he might not even know it! You run up the road to the Foghorn Tower. It is five to eleven." },
          { text: "He must have stolen the notebook.", ok: false, result: "He writes in it every night: Winnie Ruth has seen him. The notebook is his, and the tidy order isn't. Somebody must have put it in his pocket, and he might not even know it! You run up the road to the Foghorn Tower. It is five to eleven." },
        ] },
      { type: "choose", at: "foghorn_tower", save: "umbrella", go: "Stop the man at the Foghorn Tower", npc: LINUS,
        text: [`He is standing under the last lamp, with a cloak in each hand, like two shields. He is about twenty. “I'm Linus Marrable, of the Night Watch!” he shouts. “First year! Don't come any closer!”

“Why two cloaks?” you ask.

“Somebody always steals one,” he says sadly.

He has been working on this alone, at night, without telling anybody, because he is afraid that they'll laugh. He doesn't know that he carries the orders himself.

If you tell him, he'll be hurt, but he has a list of every dark street since March. If you say nothing and take the paper out of his pocket each night, you will know what the gangs are going to do.`,
        `He is standing under the last lamp, holding up a cloak in each hand as if they were shields. He looks about twenty. “I'm Linus Marrable, of the Night Watch!” he shouts nervously. “Don't come any closer!”

“Why do you carry two cloaks?” you ask.

“Because somebody always steals one,” he says sadly.

Then he explains. He noticed weeks ago that somebody was putting out the lamps, and he has been investigating it alone, at night, because he was afraid that the others would laugh at him. It is clear that he has no idea that the orders are travelling in his own pocket.

If you tell him the truth, it will hurt him, but he will be on your side, and he has a list of all the streets that have gone dark. If you say nothing, you can secretly read the orders in his pocket every night and find out what the gangs are planning.`,
          `He's got his back against the last lamp and a cloak in each fist, held up like a pair of shields. He can't be much over twenty. “Linus Marrable, Night Watch!” he shouts, rather high. “First year! Stay where you are!”

“Why two?” you ask.

He lowers them. “People keep pinching one,” he says.

It all comes out then. He'd spotted the pattern weeks ago, and he's been following it up by himself, at night, since he was afraid that the others would laugh. It clearly hasn't entered his head that he's been delivering the orders.

Tell him, and it'll go hard with him; but he's got a list of every street since March, and he'd be on your side. Keep quiet and help yourself to what's in his pocket, and you'd be one step ahead of the gangs for as long as he goes on not knowing.`],
        question: "What do you do?",
        choices: [
          { id: "confront", text: "Show him the paper, and tell him everything.", result: "He reads it three times. He goes red, and then white. “I've been carrying their messages for them,” he says. He sits down on the step, and you give him his chestnuts. After the fourth one he takes out his notebook and tears out eleven pages for you. “Next time,” he says, “I'm bringing lamps.”", gift: { shards: 5 } },
          { id: "take", text: "Say goodnight, and take the note without a word.", result: "You shake his hand, and with the other hand you are quick. He goes home happy: at last he has met somebody who didn't laugh. In your pocket you have the next order, and tomorrow there will be another in his. You eat his chestnuts. They don't taste of much.", gift: { items: ["scroll", "potion"] } },
        ] },
    ],
    epilogueOn: "umbrella",
    epilogue: { confront: "The road to the Foghorn Tower stayed lit all night. A young watchman is sewing up the pockets of his cloak, badly.", take: "The road to the Foghorn Tower stayed lit all night. Linus Marrable has told everybody about his new friend. He has lost a cloak again." },
    reward: { xp: 175, shards: 7, items: ["potion", "scroll"], piece: "umber_boots", best: ["aegis"] },
  },

  m11_2: {
    code: "M11-2", bestAt: 6, title: "Bolted from the Inside", kind: "Mystery", minutes: 15,
    about: "A man lies unconscious in a room that is locked from the inside. Find out who did it, and how.",
    intro: [`Hunter,

Edmund Locke is the keeper of the lamps of Umberlack. He has the only master key: it opens every lamp in the town.

Yesterday morning they found him in his room, on his bed, and they couldn't wake him. He is alive, but he is still asleep. The door was bolted from the inside. The window has been nailed shut for years. And the key was in his hand.

But that same night somebody used the master key, and forty lamps went out.

So nobody went in, nobody came out, and the key never left the room. All of that is impossible, and it happened. When something is impossible, one of the things that you believe must be wrong. Find out which one.`,
      `Hunter,

In Umberlack there is a master key that opens every lamp in the town. It belongs to Edmund Locke, the keeper of the lamps.

Yesterday morning he was found lying on his bed at Arkwell's Inn. He was breathing, but nobody could wake him, and he is still asleep now. His door had been locked from the inside with a heavy iron bolt, so they had to break it down. The window has been nailed shut for years. The key was in his hand.

However, during that same night somebody used the master key to open forty lamps and put them out.

It seems that nobody went in, nobody came out, and the key never left the room. That is impossible, but it happened. So one of the things that we believe must be wrong. Read the report at the House of the Watch first, and then find out which one it is.`,
          `Hunter,

There's one master key in Umberlack that opens every lamp in the town, and it belongs to the keeper of the lamps, a careful man called Edmund Locke.

Yesterday morning he was discovered on his bed at Arkwell's Inn, breathing but quite impossible to wake. The door had been bolted from the inside, and they'd had to break it down. The window's been nailed shut since before he moved in. The key was in his hand.

That would be curious enough. But during that same night somebody went round with the master key and put out forty lamps.

Nobody can have got in, nobody can have got out, and the key can't have left the room. When you're faced with something that can't have happened, and has, it generally means that one of the things you're sure of isn't so. Go and find out which.`],
    steps: [
      { type: "read", at: "inquiry_house", title: "The report", prop: "ui_read", go: "Read the report at the House of the Watch",
        text: [`A kind old lady with a number on her collar takes your coat. “Dreadful night, dear,” she says. You sit down with the report:

1. The door was bolted from the inside. (Two guards saw it.)
2. The window is nailed shut. (The nails are old.)
3. Mr Locke doesn't wake up. (The healer has tried.)
4. Mr Locke had the master key in his hand.
5. He must have been attacked by somebody in the room.

Somebody has drawn a line under number five, three times.`,
        `A kind old lady with a brass number on her collar takes your coat at the door. “What a terrible night, dear,” she says. You sit down and read the report:

“1. The door was bolted from the inside. Two guards had to break it down.
2. The window is nailed shut. The nails are old.
3. Mr Locke cannot be woken. The healer has tried.
4. The master key was in Mr Locke's hand.
5. The attacker must have been in the room with him.”

Somebody has underlined number five three times. But that doesn't mean that anybody has proved it.`,
          `A kind little old lady with a brass number on her collar relieves you of your coat. “What a night, dear,” she says. You settle down with the report.

“One. Door bolted from within: broken down by two guards. Two. Window nailed shut: nails old and rusted. Three. Mr Locke cannot be roused: seen by the healer. Four. The master key was in Mr Locke's hand. Five. The attacker must have been in the room with him.”

Number five has been underlined three times, which isn't the same as being proved.`],
        question: "Which of these is NOT a fact?",
        choices: [
          { text: "Number five. Nobody saw an attacker.", ok: true, result: "“Must have been” is a guess that is dressed up as a fact. Perhaps nobody was ever in that room. And number four is interesting too: it was A key. Did anybody check that it was THE key? You get your coat back, and you go to the inn." },
          { text: "Number two. Windows can be opened.", ok: false, result: "The nails are old and rusty: it is a fact. But “he MUST have been attacked by somebody in the room”? Nobody saw that. It is only a guess! Perhaps there was never anybody in there. You get your coat back, and you go to the inn." },
          { text: "Number three. He might be acting.", ok: false, result: "The healer played a trumpet next to his ear. He is asleep. But “he MUST have been attacked by somebody in the room”? Nobody saw that. It is only a guess! Perhaps there was never anybody in there. You get your coat back, and you go to the inn." },
        ] },
      { type: "read", at: "boarding_house", title: "Room six", npc: { name: "Mrs Arkwell, landlady", sprite: "npc_arkwell" }, go: "Look at the room at Arkwell's Inn",
        text: [`“I was at the market until midnight,” says Mrs Arkwell. “Forty people saw me. And I have keys, but a key doesn't open a BOLT.”

The room is small. A bed, a chair, a coat. In the wall, next to the door, there is a square hole with a lamp in it.

“That lamp lights the room AND the corridor,” she says. “It saves oil. There is a little glass door on each side.”

The lamp burned all night, and it is still full. On the side of the corridor there are new scratches, long and thin, like the marks of a lamplighter's pole. And the room smells sweet.`,
        `“I was at the market until midnight, and forty people saw me there,” says Mrs Arkwell. “I do have keys to all the rooms, but his door was closed with a bolt on the inside. No key can open that.”

It is a small room, with a bed and a chair. Next to the door there is a square hole in the wall, with a lamp in it.

“That lamp gives light to the room and to the corridor outside,” she explains, “so I only need oil for one. It has a little glass door on each side.”

The lamp has been burning all night, but it is still completely full of oil. On the side of the corridor you can see some new scratches, long and thin, like the marks of the long pole that a lamplighter uses. There is also a sweet smell in the room, and it is making you sleepy.`,
          `“I was at the market till gone midnight, as forty people will tell you,” says Mrs Arkwell. “And before you ask, yes, I've got keys to every room. You show me the key that opens a bolt.”

It's a small room. There's a bed, there's a chair, and by the door there's a square hole in the wall with a lamp burning in it.

“Does for the room and the corridor both,” she explains. “Saves on oil. It's got a little glass door either side.”

It's been alight since the night before last, and yet it's full to the brim. Round the opening on the corridor side there are some new scratches, long and thin, the kind that a lamplighter's pole might make. And there's a sweetish smell in here that makes you want to sit down.`],
        question: "What must have happened?",
        choices: [
          { text: "Somebody filled the lamp from the corridor, with something that made him sleep.", ok: true, result: "It burned all night and it is still full, so somebody must have filled it. Nobody needed to go in: the smoke did it. And the person had a lamplighter's pole. You open the window. You can't, so you go out quickly. Lamp oil comes from the Tallow Works." },
          { text: "Mrs Arkwell must have opened the door.", ok: false, result: "She can't have: forty people saw her at the market, and a key doesn't open a bolt. But the lamp burned all night, and it is still FULL. Somebody must have filled it from the corridor, with something that makes you sleep! Lamp oil comes from the Tallow Works." },
          { text: "The fog must have come in.", ok: false, result: "It can't have: there was a lamp. And look at that lamp! It burned all night, and it is still FULL. Somebody must have filled it from the corridor, with something that makes you sleep. Lamp oil comes from the Tallow Works." },
        ] },
      { type: "fight", at: "tallow_works", foes: [rats], go: "Look for the sales book at the Tallow Works", text: "There is nobody in the workshop. The sales book is on the table. On top of the book there is a rat, and on top of the table there are thirty more. They have eaten the ink, the candles and most of a chair. They turn round together. You must have come at dinner time.", won: "They go through the wall like water. The last page of the book still has three quarters left: “One bottle of poppy oil, for ‘my bad back’. Paid: S. Sloe, apprentice lamplighter.” He is nineteen, and you have seen him jump over a boat. Now the key. In Pawnbrokers' Row there is somebody who knows about keys." },
      { type: "talk", at: "pawn_row", npc: THORA, go: "Show the key to Thora Tenter in Pawnbrokers' Row",
        scene: "In a locksmith's workshop. The player shows Thora Tenter the master key that was found in Edmund Locke's hand. It is a bad copy with soap in its teeth. The player finds out how it was made, and who might have done it.",
        open: ["You put the key on the table. The locksmith looks at it, and then she looks at you. “Who made THIS?” she says. She sounds personally offended.",
          "You put the key on the table. The locksmith looks at it, and then she looks at you. “Who made this?” she asks, as if somebody had insulted her family.",
          "You lay the key on the bench. The locksmith gives it one look, and then she gives you one. “Who,” she says, “is responsible for that?” She couldn't sound more offended if you'd laid a dead fish there."],
        goals: [
          { id: "real", text: "Ask if it is the real key", rule: "The player has asked whether the key is the original, what is wrong with it, or how old it is." },
          { id: "how", text: "Ask how somebody could have copied it", rule: "The player has asked or guessed how the copy was made." },
          { id: "who", text: "Ask who might have done it", rule: "The player has asked who might have copied it, or whether anybody asked her about it." },
        ],
        script: [
          { say: ["“I hope that you didn't pay for it.”", "“I'm Thora Tenter, and I've made keys all my life. I hope you didn't pay any money for that one.”",
          "“I do hope nobody charged you for it.”"], options: {
            easy: [
              { text: "“It was in Mr Locke's hand. Isn't it the real one?”", ok: true, why: "A negative question: you believed one thing, and now you aren't sure." },
              { text: "“It was in Mr Locke's hand. Is it not real one?”", ok: false, why: "“The real one”: with “one” you need “the”." },
              { text: "“It was in Mr Locke's hand. It isn't the real one, isn't it?”", ok: false, why: "After a negative sentence, a positive tag: “It isn't the real one, is it?”" }],
            mid: [
              { text: "“Mr Locke was holding it when they found him. Do you mean it isn't the real one?”", ok: true, why: "“Do you mean (that)…?”: to check that you have understood." },
              { text: "“Mr Locke was holding it when they found him. Are you meaning it isn't the real one?”", ok: false, why: "“Mean” isn't used with -ing here: “Do you mean…?”" },
              { text: "“Mr Locke was holding it when they found him. Do you mean it isn't the truth one?”", ok: false, why: "“Truth” is a noun. A key is “real”." }],
            full: [
              { text: "“You mean to say it might not be the genuine article?”", ok: true, why: "“The genuine article”: the real thing. And “might not”, two words." },
              { text: "“You mean to say it may no be the genuine article?”", ok: false, why: "The negative is “may not” or “might not”." },
              { text: "“You mean to say it can be not the genuine article?”", ok: false, why: "“It might not be”: “can” isn't used for this." }] } },
          { say: ["“This? It's a copy. Two days old, or three. It wouldn't open a box of fish. And look, there's something white in the teeth.”", "“Of course it isn't. This is a copy, made two or three days ago, and very badly. It could never open a lamp. Look at the teeth of the key. Can you see something white? Smell it.”",
          "“That's a copy, that is. Three days old, if it's a day, and it wouldn't open a box of herring. Have a look in the teeth, there. See that white stuff? Have a sniff.”"], options: {
            easy: [
              { text: "“It's soap! They must have used soap to copy it.”", ok: true, why: "“Must have” + participle: you are almost sure about the past." },
              { text: "“It's soap! They must used soap to copy it.”", ok: false, why: "You need “have”: “They must have used soap”." },
              { text: "“It's soap! They must have use soap to copy it.”", ok: false, why: "After “have”, the participle: “They must have used”." }],
            mid: [
              { text: "“It smells of soap. They must have used soap to copy the real key.”", ok: true, why: "“Must have” + participle: you are sure about something in the past." },
              { text: "“It smells of soap. They must used soap to copy the real key.”", ok: false, why: "For the past: “must have used”." },
              { text: "“It smells of soap. They must have use soap to copy the real key.”", ok: false, why: "After “must have”, the participle: “used”." }],
            full: [
              { text: "“Soap. So somebody must have got hold of the real one and pressed it into a bar.”", ok: true, why: "“Get hold of” something: manage to have it. And “must have” + participle." },
              { text: "“Soap. So somebody must have get hold of the real one and pressed it into a bar.”", ok: false, why: "After “have”, the participle: “must have got hold of”." },
              { text: "“Soap. So somebody should have got hold of the real one and pressed it into a bar.”", ok: false, why: "“Should have” means it was a good idea and nobody did it. For a deduction, “must have”." }] } },
          { say: ["“Exactly. Thirty seconds with the real key, and some soap. Then they gave him back the wrong one.”", "“Exactly. You press the real key into a bar of soap, and that leaves its shape. It only takes half a minute. Then you make a copy, keep the real key and give the owner the false one. He wouldn't notice until he tried to open a lamp.”",
          "“There you are. Half a minute alone with the real one is all it takes. Then you hang on to that, and slip him this. He'd not have noticed till he tried it in a lamp.”"], options: {
            easy: [
              { text: "“Who might have done it?”", ok: true, why: "“Might have” + participle: a possibility in the past." },
              { text: "“Who might has done it?”", ok: false, why: "After “might”, always “have”." },
              { text: "“Who did might do it?”", ok: false, why: "With “might” there is no “did”: “Who might have done it?”" }],
            mid: [
              { text: "“Has anybody asked you about soap lately?”", ok: true, why: "“Lately”: in the last few days or weeks. It goes with the present perfect." },
              { text: "“Did anybody asked you about soap lately?”", ok: false, why: "After “did”, the simple verb. And with “lately”: “Has anybody asked you…?”" },
              { text: "“Has somebody asked to you about soap lately?”", ok: false, why: "“Ask” somebody, without “to”: “Has anybody asked you…?”" }],
            full: [
              { text: "“Nobody's been in asking odd questions about soap, have they?”", ok: true, why: "“Nobody” takes a positive tag, and “they”: “have they?”" },
              { text: "“Nobody's been in asking odd questions about soap, haven't they?”", ok: false, why: "“Nobody” is already negative: “have they?”" },
              { text: "“Anybody's been in asking odd questions about soap, has he?”", ok: false, why: "At the start of a negative statement, “nobody”: “Nobody's been in…, have they?”" }] } },
        ],
        end: ["Thora Tenter puts down her hammer. “A boy came last week,” she says. “Oil on his sleeves. He asked me how long soap keeps a shape. I thought that it was a joke.” She thinks. “I said four hours,” she says. She pushes the key back to you with one finger. “Take that away, please. My tools can see it.”",
          "Thora Tenter puts down her hammer. “A boy came in last week,” she says slowly. “There was oil on his sleeves. He wanted to know how long a bar of soap can keep a shape, and I thought he was joking. I told him about four hours.” She pushes the key back to you with one finger. “It was Silvan Sloe, the lamplighter's apprentice. You'll find him at Lantern Market.”",
          "Thora Tenter lays down her hammer. “There was a lad in last week,” she says slowly. “Oil up to his elbows. Wanted to know how long a bar of soap'll hold a shape. I took it for a joke.” There's a pause. “Four hours, I told him,” she says. She pushes the key back across the bench with one finger. “Take it away, would you? Not in front of the tools.”"],
        fail: "“Speak up,” says Thora Tenter, who has been hitting metal for thirty years. “And speak straight. I can't do anything with a bent sentence.”" },
      { type: "choose", at: "lantern_market", save: "silvan", go: "Find Silvan Sloe at Lantern Market", npc: SILVAN,
        text: [`Silvan Sloe is filling a lamp in the market. You say three words: “poppy”, “soap”, “pole”. He drops the oil.

“Nobody was supposed to get hurt!” he says. “I swapped the key at breakfast, and that night I only had to make him sleep, so that he didn't check his lamps. I never went IN.”

“Who told you to?”

“I don't KNOW. I find notes in my pocket. The first one said that they knew about my father's debts. I've never seen anybody put them there. I've stopped wearing a coat, and there was one in my sock.”

He gives you the real key. His hands are black with oil, and he can't stop crying.`,
        `You find Silvan Sloe filling a lamp in the market. You only need to say three words: poppy, soap and pole. He drops the oil.

“Nobody was supposed to get hurt!” he says. “I changed the keys while he was having breakfast. That night I only had to make sure that he slept, so that he wouldn't go out to check his lamps. I put the poppy oil in the lamp from the corridor. I never went into his room.”

You ask him who told him to do it.

“I don't know! I find notes in my pocket. The first one said that they knew about my father's debts. I have never seen the person who puts them there. I even stopped wearing a coat, and then I found one in my sock.”

He gives you the real key. He is nineteen, his hands are black with oil, and he can't stop crying.`,
          `You find Silvan Sloe topping up a lamp on the far side of the market. You only need three words: poppy, soap, pole. The can slips through his fingers.

“Nobody was meant to get hurt,” he says. “I'd swapped the key over at breakfast. That night I just had to see he slept through, or he'd have gone to check his lamps. I never set foot in there. I only did the lamp.”

And who'd told him to?

“That's just it, I don't know! They're in my pocket. Notes. The first one was all about what my dad owes. I've never once seen who puts them there. I gave up wearing a coat, and I found one in my sock.”

He holds out the real key. He's nineteen, he's covered in oil, and he can't stop crying.`],
        question: "What do you do with him?",
        choices: [
          { id: "law", text: "Take him to the court, and speak for him.", result: "You explain it clearly: the lamp with two doors, the poppy oil, the soap. Nobody went in, because nobody had to. Then you explain about the notes. He gets six months of cleaning lamps, with a guard watching. “It's what I did before,” he says, “but now I sleep.”", gift: { shards: 5 } },
          { id: "spy", text: "Let him go on, and read his notes first.", result: "He nods, very fast. From now on, you see each note before he obeys it. And when he has to answer, you tell him what to write. It isn't comfortable for him. You notice that he looks behind him now with every step, and that you have started doing it too.", gift: { items: ["scroll", "potion"] } },
        ] },
    ],
    epilogueOn: "silvan",
    epilogue: { law: "Edmund Locke woke up at noon and asked who had filled his lamp so badly. The real key is on a chain round his neck.", spy: "Edmund Locke woke up at noon. He thinks that he fell asleep over a book. Silvan Sloe brings him his tea now, with sugar, and can't look at him." },
    reward: { xp: 195, shards: 8, items: ["potion", "aegis"], piece: "umber_pin", best: ["scroll"] },
  },

  m11_3: {
    code: "M11-3", bestAt: 7, title: "Before the Tide Bell", kind: "Evidence", minutes: 16,
    about: "The evidence against a criminal has disappeared, and his trial is tonight. Get it back.",
    intro: [`Hunter,

Magnus Threlkeld works for the canal gang. People borrow money, and he collects it. If they can't pay, he collects fingers.

It took the House of the Watch two years to catch him. His trial is tonight. In Umberlack the court gives its sentence when the tide comes in: a bell rings, and that is the end, whatever has or hasn't been said.

This morning the box with the evidence disappeared. Without it he'll walk out of the front door, and he will probably wave.

You have until the bell. Find what was in the box, and bring back as much as you can. And look hard at everything before you show it to a judge. If something is too good to be true, somebody might have wanted you to find it.`,
      `Hunter,

The canal gang lends money to poor people, and Magnus Threlkeld is the man who collects it. If they can't pay, he breaks their fingers.

It took the Night Watch two years to catch him, and his trial is tonight. In Umberlack, the court has a strange rule. The trial ends when the tide comes in: when the sea reaches the third step of the building, a bell rings, and the judge has to decide with whatever he has heard until then.

This morning the box with all the evidence against Threlkeld disappeared. Without it, the judge will have to let him go.

Speak to Edwina Stroud, the clerk of the court, and find out what was in the box. Then get back as much of it as you can before the bell rings. But examine everything carefully before you show it to the judge. If something is too easy to find, somebody may have left it there for you.`,
          `Hunter,

If you borrow from the canal gang and fall behind, you'll have a visit from Magnus Threlkeld. He starts with the little finger.

It's taken the House of the Watch two years to bring him to trial, and the trial's tonight. The Tide Court passes sentence at high water. When the sea reaches the third step a bell rings, and that's that, regardless of who was in the middle of a sentence.

This morning somebody noticed that the box of evidence wasn't there. Without it he'll be out of the front door by supper time, and he's the kind that waves.

You've got until the bell. Find out what was in the box and get back as much of it as you can. But do look hard at whatever turns up before you wave it at a judge. Things that turn up very easily have sometimes been left where you'd find them.`],
    steps: [
      { type: "talk", at: "tide_court", npc: EDWINA, go: "Speak to Edwina Stroud at the Tide Court",
        scene: "On the steps of the Tide Court, with the sea rising. The clerk Edwina Stroud explains what evidence against Magnus Threlkeld has disappeared, and how much time is left before the bell.",
        open: ["The sea is on the first step. A woman with ink on her nose is running up and down with a pile of papers. “If it's not about the box, come back next year!” she says.",
          "The sea has already reached the first step. A woman with ink on her nose is running up and down the stairs with her arms full of papers. “If this isn't about the box,” she says without stopping, “come back tomorrow!”",
          "The sea has reached the first step. A woman with ink on her nose is going up and down the stairs with an armful of papers. “If this isn't about the box,” she says without stopping, “it'll have to wait until I'm dead.”"],
        goals: [
          { id: "what", text: "Ask what was in the box", rule: "The player has asked what the box contained or what is missing." },
          { id: "time", text: "Ask how much time you have", rule: "The player has asked how much time is left or when the bell rings." },
          { id: "who", text: "Ask who could have taken it", rule: "The player has asked who could have taken the box or where it was last seen." },
        ],
        script: [
          { say: ["“It IS about the box? Then walk with me!”", "“It IS about the box? Thank goodness! I'm Edwina Stroud. Walk with me, I can't stop.”",
          "“It is? Oh, thank heavens. Keep up, then.”"], options: {
            easy: [
              { text: "“What was in it?”", ok: true, why: "The preposition goes at the end: “What was in it?”" },
              { text: "“What was it in?”", ok: false, why: "That asks where the box was! “What was in it?”" },
              { text: "“What did it have in?”", ok: false, why: "“What was in it?” or “What did it have in it?”" }],
            mid: [
              { text: "“Could you tell me what was inside it?”", ok: true, why: "A polite question, with normal word order after “what”." },
              { text: "“Could you tell me what was it inside?”", ok: false, why: "In an indirect question, normal word order: “what was inside it”." },
              { text: "“Could you say me what was inside it?”", ok: false, why: "“Tell” somebody something. “Say” doesn't take the person: “tell me”." }],
            full: [
              { text: "“What exactly are we short of?”", ok: true, why: "“Be short of” something: not have enough of it, or any." },
              { text: "“What exactly are we short from?”", ok: false, why: "“Short of” something." },
              { text: "“What exactly do we fault?”", ok: false, why: "“¿Qué nos falta?” is “What are we short of?” or “What's missing?”" }] } },
          { say: ["“Three things! His dice, which always show six. His account book, with the name of everybody who paid. And a receipt with his signature.”", "“Three things. First, his dice: he cheats with them, because they always show a six. Second, his account book, with the names of all the people who have paid him. And third, a receipt with his signature, although I never saw that one myself.”",
          "“Three things. A pair of dice, his, that couldn't roll a five if you begged them. His account book, with everybody who's paid him, and how many fingers they had. And a signed receipt. I never saw that one myself, it only came in last week.”"], options: {
            easy: [
              { text: "“How much time have we got?”", ok: true, why: "“Time” is uncountable: “how much”." },
              { text: "“How many time have we got?”", ok: false, why: "“Time” is uncountable: “How much time…?”" },
              { text: "“How much time we have got?”", ok: false, why: "In a question the verb goes first: “have we got”." }],
            mid: [
              { text: "“How long have we got before the bell rings?”", ok: true, why: "“How long…?” for time. After “before”, the present, although it is the future." },
              { text: "“How long have we got before the bell will ring?”", ok: false, why: "After “before”, the present: “before the bell rings”." },
              { text: "“How much long have we got before the bell rings?”", ok: false, why: "“How long” or “how much time”, not both." }],
            full: [
              { text: "“And how long before the bell goes?”", ok: true, why: "A bell “goes” when it rings. And “how long before…”, short and good." },
              { text: "“And how long before the bell will go?”", ok: false, why: "After “before”, the present: “before the bell goes”." },
              { text: "“And how much before the bell goes?”", ok: false, why: "For time, “how long before…”" }] } },
          { say: ["She looks at the sea. It is on the second step now. “Two steps,” she says.", "She looks at the sea, which has just reached the second step. “When the water gets to the third step, it's over,” she says. “So, not very long.”",
          "She glances at the water, which has just found the second step. “About a step and a half,” she says."], options: {
            easy: [
              { text: "“Who could have taken the box?”", ok: true, why: "“Could have” + participle: a possibility in the past." },
              { text: "“Who could took the box?”", ok: false, why: "“Could have taken”: “have” + participle." },
              { text: "“Who could have took the box?”", ok: false, why: "“Take, took, taken”: “could have taken”." }],
            mid: [
              { text: "“Who could have taken the box?”", ok: true, why: "“Could have” + participle: what was possible in the past." },
              { text: "“Who could took the box?”", ok: false, why: "For the past: “could have taken”." },
              { text: "“Who could have took the box?”", ok: false, why: "After “have”, the participle: “taken”." }],
            full: [
              { text: "“It can't have walked out by itself. Who saw it last?”", ok: true, why: "“Can't have” + participle: it is impossible. “Who” is the subject, so no “did”." },
              { text: "“It mustn't have walked out by itself. Who did see it last?”", ok: false, why: "For something impossible, “can't have”. And “Who saw it last?”" },
              { text: "“It can't has walked out by itself. Who saw it the last?”", ok: false, why: "After “can't”, always “have”. And “saw it last”." }] } },
        ],
        end: ["“It was at the House of the Watch last night,” says Edwina Stroud. “They have a book. Everything that leaves is in the book!” She stops for the first time. “I've written his name on forty-one pages,” she says. “I'd like to write ‘guilty’ on one of them.” Then she runs up the stairs again.",
          "“Last night it was at the House of the Watch,” says Edwina Stroud. “They have a book there, and they write down everything that goes in or out. Start with that!” Then she stops for the first time. “I have written that man's name on forty-one pages,” she says. “I would love to write the word ‘guilty’ on one of them.” And she runs up the stairs again.",
          "“It was in the evidence room at the House of the Watch last night,” says Edwina Stroud. “They keep a register. Nothing goes out without being signed for.” She comes to a halt, for the first time. “I've written that man's name on forty-one separate pages,” she says. “I'd so like to write ‘guilty’ on one of them.” And she's off up the stairs again."],
        fail: "“Shorter!” says Edwina Stroud. “Clearer! The sea isn't waiting for you, so I don't see why I should.”" },
      { type: "read", at: "inquiry_house", title: "The register", prop: "ui_read", go: "Read the register at the House of the Watch",
        text: [`The little old lady at the entrance takes your coat. “Lost something, dear?” she says kindly. You open the register:

YESTERDAY
Six o'clock: the box is in the evidence room. (Checked.)
Half past six: Watchman Hobb leaves. No bags.
Seven o'clock: Watchman Farr leaves. No bags.
After that, nobody else is in the building, except the staff.
TODAY
Seven o'clock: the box isn't there. The door hasn't been broken.

“We looked at everybody's bags,” says the guard. “I'd have seen a STRANGER. The box is this big. You could hide it under a coat, I suppose. But who looks under a coat?”`,
        `The old lady at the entrance takes your coat. “Have you lost something, dear?” she asks kindly. You open the book at yesterday's page:

“Six o'clock: the box is in its room. Checked.
Half past six: Watchman Hobb leaves, without any bags.
Seven o'clock: Watchman Farr leaves, without any bags.
After that, there is nobody in the building except the people who work at the door and in the kitchen.
This morning at seven: the box has gone. The lock isn't broken.”

“We look inside every bag,” says the guard, “and I would certainly have noticed a stranger. The box isn't very big. I suppose that you could hide it under a coat.” He laughs. “But we can't look under everybody's coat!”`,
          `The little old lady at the entrance takes your coat. “Lost something, dear?” she says sympathetically. You turn up yesterday's page in the register.

“Six. Box in evidence room, checked. Half past. Watchman Hobb out, no bags. Seven. Watchman Farr out, no bags. After which, building empty but for the staff.” And this morning: “Seven. Box gone. Lock undamaged.”

“We go through all the bags,” says the guard, wounded. “And there can't have been a stranger, I'd have noticed. It's about so big. You could get it out under a coat, I dare say.” He laughs. “But you can't go looking under people's coats.”`],
        question: "Who must have taken the box?",
        choices: [
          { text: "Somebody who belongs in the building.", ok: true, result: "No stranger, no broken lock: it must have been somebody that nobody thought of mentioning. But you have no time for that now, because the sea is coming up. Things that are stolen in Umberlack are for sale by lunch. Pawnbrokers' Row!" },
          { text: "A stranger, through the window.", ok: false, result: "The guard would have seen a stranger, and nothing was broken. It must have been somebody who belongs here, somebody that nobody thought of mentioning. But the sea is coming up! Things that are stolen in Umberlack are for sale by lunch. Pawnbrokers' Row!" },
          { text: "Watchman Farr. He left last.", ok: false, result: "He was the last WATCHMAN. “Except the staff,” says the book. It might be anybody who belongs here and nobody thought of mentioning. But the sea is coming up! Things that are stolen in Umberlack are for sale by lunch. Pawnbrokers' Row!" },
        ] },
      { type: "talk", at: "pawn_row", npc: PYM, go: "Buy the dice from Alban Pym in Pawnbrokers' Row",
        scene: "In a dusty pawnshop. Magnus Threlkeld's loaded dice are in the window with a price of ten shards. The player bargains with Alban Pym, and shows by reasoning that the dice must have been stolen and that nobody else would buy them.",
        open: ["In the window, between a trumpet and a wooden leg, there are two dice. The label says “10 shards”. “Beautiful, aren't they?” says a man in velvet.",
          "There is a pair of dice in the window, between a trumpet and a wooden leg. The price is ten shards. “Beautiful, aren't they?” says a man in a velvet jacket. “I'm Alban Pym. I buy and sell everything, and I never ask questions.”",
          "Between a trumpet and a wooden leg there's a pair of dice in the window, priced at ten shards. “Lovely, aren't they?” says a man in a velvet jacket. “They've only had one careful owner.”"],
        goals: [
          { id: "roll", text: "Ask to try them", rule: "The player has asked to try, roll or look at the dice." },
          { id: "stolen", text: "Show that they must have been stolen, or that they are false", rule: "The player has said that the dice must be stolen, loaded or impossible to sell." },
          { id: "price", text: "Agree on a better price", rule: "The player has offered or asked for a lower price." },
        ],
        script: [
          { say: ["“Ten shards. A bargain!”", "“Ten shards for the pair. At that price, I'm almost giving them away.”",
          "“Ten shards. I'm robbing myself.”"], options: {
            easy: [
              { text: "“May I roll them first?”", ok: true, why: "“May I”: permission, very polite." },
              { text: "“May I to roll them first?”", ok: false, why: "After “may”, no “to”." },
              { text: "“Do I may roll them first?”", ok: false, why: "“May” makes its own question: “May I roll them?”" }],
            mid: [
              { text: "“Would you mind if I tried them first?”", ok: true, why: "“Would you mind if I” + past: a polite way to ask permission." },
              { text: "“Would you mind if I try them first?”", ok: false, why: "After “would you mind if I”, past: “tried”." },
              { text: "“Would you mind to let me try them first?”", ok: false, why: "After “would you mind”, the verb with -ing: “letting me try”." }],
            full: [
              { text: "“Would you mind if I gave them a roll?”", ok: true, why: "“Would you mind if I” + past: the elegant way." },
              { text: "“Would you mind if I would give them a roll?”", ok: false, why: "After “if I”, the past: “if I gave them a roll”." },
              { text: "“Would you mind me to give them a roll?”", ok: false, why: "“Would you mind me giving…” or “if I gave…”" }] } },
          { say: ["Six and six. You roll again: six and six. “Lucky you!” says Alban Pym.", "You roll them, and they show two sixes. You roll them again: two sixes. “This must be your lucky day!” says Alban Pym, looking at the ceiling.",
          "Double six. You roll them again. Double six. “My word, it must be your lucky day,” says Alban Pym, looking at the ceiling."], options: {
            easy: [
              { text: "“They can't be normal dice. And they must have been stolen!”", ok: true, why: "“Can't be” for now and “must have been” for the past." },
              { text: "“They mustn't be normal dice. And they must have been stolen!”", ok: false, why: "For something impossible, “can't be”. “Mustn't” forbids it." },
              { text: "“They can't be normal dice. And they must have be stolen!”", ok: false, why: "After “have”, “been”: “must have been stolen”." }],
            mid: [
              { text: "“It isn't luck. They always show a six, so they must have been stolen from the Watch.”", ok: true, why: "“Must have been” + participle: a passive about the past, and you are sure." },
              { text: "“It isn't luck. They always show a six, so they must have stolen from the Watch.”", ok: false, why: "The dice didn't steal anything: “must have been stolen”." },
              { text: "“It isn't luck. They always show a six, so they must been stolen from the Watch.”", ok: false, why: "“Have” is missing: “must have been stolen”." }],
            full: [
              { text: "“Luck's got nothing to do with it. These must have been lifted from the House of the Watch.”", ok: true, why: "“Have nothing to do with” something. And “lift”: steal, quietly." },
              { text: "“Luck's got nothing to see with it. These must have been lifted from the House of the Watch.”", ok: false, why: "“No tener nada que ver” is “have nothing to DO with”." },
              { text: "“Luck's got nothing to do with it. These must be lifted from the House of the Watch yesterday.”", ok: false, why: "“Yesterday” is past: “must have been lifted”." }] } },
          { say: ["“Stolen? Here?” He puts a hand on his heart. “I'm shocked. Eight.”", "“Stolen? From my shop?” He puts one hand on his heart. “I had no idea! In that case… eight shards.”",
          "“Stolen? In MY shop?” He lays a hand on the velvet. “You find me speechless. Eight.”"], options: {
            easy: [
              { text: "“Nobody else will buy them. I'll give you three.”", ok: true, why: "“I'll” + verb: an offer. And a reason, which is worth more." },
              { text: "“Nobody else won't buy them. I'll give you three.”", ok: false, why: "“Nobody” is already negative: “Nobody else will buy them.”" },
              { text: "“Nobody else will buy them. I give you three, no?”", ok: false, why: "For an offer now, “I'll give you three.”" }],
            mid: [
              { text: "“Nobody else would buy them now. If you say three, I'll take them.”", ok: true, why: "“If” + present, “will”: a clear offer." },
              { text: "“Nobody else would buy them now. If you'll say three, I take them.”", ok: false, why: "It is the other way round: “If you say three, I'll take them.”" },
              { text: "“Nobody else would to buy them now. If you say three, I'll take them.”", ok: false, why: "After “would”, no “to”: “would buy”." }],
            full: [
              { text: "“Who else is going to take them off your hands? Three, and I never saw the trumpet.”", ok: true, why: "“Take something off somebody's hands”: free them of it. And now he's looking at the trumpet." },
              { text: "“Who else is going to take off them your hands? Three, and I never saw the trumpet.”", ok: false, why: "“Take them off your hands”, in that order." },
              { text: "“Who else is going to take them off your hands? Three, and I would never see the trumpet.”", ok: false, why: "He wants to hear that it has already not happened: “I never saw the trumpet.”" }] } },
        ],
        end: ["“Three!” says Alban Pym happily. “That was a pleasure. Most people only shout.” He wraps the dice in paper. “Who sold them to me? A coat,” he says. “There was somebody in it. Nobody interesting. But I'll tell you something for nothing: they're burning papers in Hush Alley.”",
          "“Three it is!” says Alban Pym happily. “I really enjoyed that. Most people just shout at me.” He wraps the dice in a cloth. “You want to know who sold them to me? Somebody in a coat. I really can't remember the face. But I'll tell you something for free: right now, somebody is burning papers in Hush Alley.”",
          "“Three it is,” says Alban Pym, delighted. “You've no idea what a treat that was. Most of them just bang on the counter.” He does the dice up in tissue paper. “Who brought them in? A coat. There must have been someone inside it, but nobody that you'd remember. I'll throw this in for free, though: somebody's burning papers in Hush Alley.”"],
        fail: "“I'm a little deaf on that side,” says Alban Pym. “It's the side for numbers under ten. Try again.”" },
      { type: "fight", at: "hush_alley", foes: [mary], go: "Save the account book in Hush Alley", text: "There is a small fire at the end of the alley, and next to it there is a broken mirror. In the glass a woman is standing behind you, and her dress is red and still wet. There is nobody behind you. In the glass, she picks up the account book and holds it over the flames. She must want you to look. You mustn't look. You have to fight her by the shadow.", won: "The mirror goes dark, and the book falls out of it, a little burnt. A hundred and twelve names, in Threlkeld's own writing, and next to each name there is a sum and a number from ten to seven. You close it. The tide is on the second step. The last thing must be at Eel Canal." },
      { type: "read", at: "eel_canal", title: "The receipt", prop: "ui_match", go: "Look for the receipt at Eel Canal",
        text: [`The door of the warehouse is open. There is no guard. On a table, in the middle, under a lamp, lies the receipt. It is almost as if they were expecting you.

“Received from J. Hobb the sum of 200 shards, here on Eel Canal, on the fourth of March, the day of the Great Tide. Signed: M. THRELKELD.”

It is perfect. On the wall there is an old notice from the harbour: “FOURTH OF MARCH: GREAT TIDE. All the quays are under water. CLOSED. Nobody may come in.”`,
        `You expected to find a guard, but there isn't one, and the door of the warehouse is open. The receipt is lying in the middle of a table, with a lamp next to it, as if somebody wanted you to find it.

“I have received 200 shards from J. Hobb, here at Eel Canal, on the fourth of March, the day of the Great Tide. Signed: M. Threlkeld.”

It is exactly what you need. But on your way out you see an old notice on the wall:

“Fourth of March. Because of the Great Tide, the whole canal will be under two metres of water. All the warehouses will be closed until the sixth.”`,
          `You'd expected a guard. There isn't one, and the warehouse door is standing open. The receipt is lying by itself in the middle of a table, with a lamp placed thoughtfully beside it.

“Received of J. Hobb the sum of two hundred shards, by my own hand, at Eel Canal, this fourth of March, the day of the Great Tide. M. Threlkeld.”

It's exactly what you need. On your way out you walk past an old harbour notice, half torn off the wall. “4th March. Owing to the Great Tide the quays will be under two metres of water. All warehouses closed until the sixth.”`],
        question: "What do you think of the receipt?",
        choices: [
          { text: "He can't have signed it here that day.", ok: true, result: "The whole canal was under water. So it must be false, and they must have left it for you: if you show it, the man who defends him will show the notice, and then nobody will believe the dice or the book either. The bell is going to ring. You run to the court." },
          { text: "It must be real: it has his name on it.", ok: false, result: "Anybody can write a name. Look at the date! The canal was under two metres of water, so he CAN'T have signed it here. They must have left it for you, like cheese for a mouse. The bell is going to ring. You run to the court." },
          { text: "Hobb might have been swimming.", ok: false, result: "It would explain a lot about Hobb. But the canal was CLOSED, under two metres of water, so Threlkeld can't have signed it here. They must have left it for you, like cheese for a mouse. The bell is going to ring. You run to the court." },
        ] },
      { type: "choose", at: "tide_court", save: "receipt", go: "Present the evidence at the Tide Court", npc: { name: "The judge", sprite: "npc_judge" },
        text: [`The sea is one finger below the third step. Magnus Threlkeld is sitting with his hat already on.

“Evidence?” says the judge.

You put the dice on the table. You put the book on the table. People stand up to see it. A woman with seven fingers begins to cry.

The judge isn't sure. “It is a lot,” he says, “but it isn't a signature. Is there anything signed?”

The man who defends him smiles at your pocket. He is trying not to.`,
        `The sea has almost reached the third step. Magnus Threlkeld already has his hat on, because he is sure that he is going home.

“Well?” says the judge. “What evidence do you have?”

You put the dice on the table, and then the account book. All over the room, people stand up to see them. A woman who has lost three fingers starts to cry.

The judge isn't completely sure. “All this is very serious,” he says, “but he hasn't signed any of it. Do you have anything with his signature?”

The man who is defending Threlkeld looks at your pocket. He is trying very hard not to smile.`,
          `The sea is a finger's breadth below the third step. Magnus Threlkeld already has his hat on.

“Well?” says the judge. “What have we got?”

You set down the dice, and then the book. All over the room people get to their feet to see. A woman with seven fingers puts all of them over her mouth.

The judge rubs his chin. “It's a good deal,” he says. “It isn't a signature, though. I'd be happier if there were something signed.”

Threlkeld's advocate is gazing at your coat pocket. He's doing his very best not to smile, and it isn't quite good enough.`],
        question: "Do you show the receipt?",
        choices: [
          { id: "drop", text: "“No. But I can show you what these dice do.”", result: "You ask the judge to roll them. Six and six. He rolls them again. Then you read out the names, one after another, and at each name somebody in the room says “here”. When you get to the hundred and twelfth, the bell rings. “Guilty,” says the judge. Edwina Stroud writes it down so hard that she breaks the pen.", gift: { shards: 6 } },
          { id: "show", text: "“Yes. Here is his signature.”", result: "The man who defends Threlkeld stands up at once. He has the harbour notice ready in his hand. “Under two metres of water?” he says. “If this is false, what else is?” The judge looks at the dice, and at the book, and at you. The bell rings. Threlkeld goes out by the front door. He waves. At you.", gift: { items: ["potion"] } },
        ] },
    ],
    epilogueOn: "receipt",
    epilogue: { drop: "Magnus Threlkeld is making ropes for the next eleven years, and he is said to be careful with his fingers. Alban Pym has put up a notice with your discount.", show: "Magnus Threlkeld is free, and everybody in Pawnbrokers' Row has had a visit. But the names are known now, and people have started to talk to one another." },
    reward: { xp: 215, shards: 9, items: ["scroll", "amulet"], piece: "umber_gavel", best: ["potion"] },
  },

  m11_4: {
    code: "M11-4", bestAt: 6, title: "Whoever Keeps the Dark", kind: "The person behind it", minutes: 15, after: ["m11_1", "m11_2", "m11_3"],
    about: "Somebody inside the House of the Watch tells the gangs everything. Set a trap, and find out who.",
    intro: [`Hunter,

The gangs of Umberlack always know what the Night Watch is going to do. They know which street will be empty and which door will be open. Somebody tells them. And it must be somebody inside the House of the Watch.

Ada Brandreth trusts nobody there now. She doesn't even trust the cat. She has asked for you, because you are from outside.

She has a plan. You will invent three stories, all of them false. Each one will be told in a different way. Then you will go and see which story the gangs believed.

If you know HOW they heard it, you'll know WHO heard it. Be careful with this one. Whoever it is has been doing it for a long time, and nobody has ever noticed.`,
      `Hunter,

The gangs of Umberlack always know what the Night Watch is going to do. They know which street will be empty and which door won't be guarded. Somebody must be telling them, and it has to be somebody inside the House of the Watch.

Captain Ada Brandreth no longer trusts anybody there. She has asked for you because you come from outside.

She has a clever plan. You are going to invent three stories about hidden gold, and none of them will be true. Each story will be told in a different way. Then you will go to the three places and see where the gangs appear.

If you know which story they believed, you will know how they heard it, and that will tell you who the spy is. Be careful. This person must have been doing it for years, and nobody has ever noticed anything.`,
          `Hunter,

Whatever the Night Watch of Umberlack decides in the evening, the gangs know by bedtime. They know which street's going to be empty and which door won't be watched. They're being told, and it has to be by somebody inside the House of the Watch.

Ada Brandreth has reached the point of not trusting the cat. She's asked for you by name, chiefly on the grounds that you don't work there.

Her idea is a neat one. You're to make up three stories, none of them true, and let each one out by a different route. Then you go and see which of the three brings the gangs running. If you can tell how it got out, you've as good as got the person who let it.

Do watch your step. Whoever it is must have been at it for years, and in all that time not one watchman has noticed a thing. That isn't luck. It's somebody they've stopped seeing.`],
    steps: [
      { type: "read", at: "inquiry_house", title: "Three lies", npc: ADA, go: "Prepare the trap with Ada Brandreth at the House of the Watch",
        text: [`You hang up your coat. Well, you don't: the little old lady at the entrance does it for you. Ada Brandreth closes the door of her room.

“Three lies,” she says.

“FIRST LIE: gold at Eel Canal tonight. I'll say it ALOUD, in the big room, in front of everybody.
SECOND LIE: gold at the Foghorn Tower. I'll write it on the BOARD, where all the watchmen look.
THIRD LIE: gold at the Tallow Works. We tell nobody. It is a note, and it is already in the POCKET OF YOUR COAT.”

“Why my coat?” you ask.

“So that it stays a secret,” she says. “It's to compare. If they go to all three, they're reading our minds.”`,
        `The old lady at the entrance takes your coat, and you follow Ada Brandreth into her room. She closes the door carefully.

“We are going to tell three lies,” she says. “The first one is that there is gold at Eel Canal. I'll say it aloud in the big hall, so everybody will hear it. The second is that there is gold at the Foghorn Tower. I'll write that one on the board, where all the watchmen can read it. The third is that there is gold at the Tallow Works. We won't tell anybody about that one. I have written it on a piece of paper, and I have put it in the pocket of your coat.”

“Why do we need a lie that nobody knows?” you ask.

“To compare,” she says. “Only you and I know about it, so nobody should go to the Tallow Works tonight. If somebody does, I'll start believing in witches.”`,
          `You hand your coat to the little old lady at the entrance and follow Ada Brandreth into her room. She shuts the door behind you, opens it again, looks out, and shuts it.

“Three lies,” she says. “One: there's gold coming in by Eel Canal. I'll say that out loud in the main room, so that anyone with ears can have it. Two: gold at the Foghorn Tower. That goes up on the board, so it's for people who read. Three: gold at the Tallow Works. That one we don't tell a soul. I've written it on a slip of paper, and put it in your coat pocket.”

“What's the use of that?” you ask.

“It's to compare,” she says. “Nobody knows about it but you and me. If there's a crowd at the Tallow Works tonight, I'll start believing in witches.”`],
        question: "If the gangs go only to the Tallow Works, what does it mean?",
        choices: [
          { text: "Somebody must have read the note in the coat.", ok: true, result: "“But that's impossible,” says Ada Brandreth. “You left it…” She stops. You both look at the door. “Go to the canal first,” she says slowly. “Let's be sure. It might be the tower.” At the entrance somebody helps you into your coat, and brushes the rain off your shoulders." },
          { text: "Somebody must have been listening in the big room.", ok: false, result: "In the big room she talks about the CANAL. The Tallow Works is only in one place: on a note, in the pocket of your coat. “But nobody reads that,” says Ada Brandreth. She frowns. “Go to the canal first.” At the entrance somebody helps you into your coat, and brushes the rain off your shoulders." },
          { text: "Somebody must have read the board.", ok: false, result: "On the board she writes the TOWER. The Tallow Works is only in one place: on a note, in the pocket of your coat. “But nobody reads that,” says Ada Brandreth. She frowns. “Go to the canal first.” At the entrance somebody helps you into your coat, and brushes the rain off your shoulders." },
        ] },
      { type: "fight", at: "eel_canal", foes: [eel], go: "Watch Eel Canal", text: "You wait behind a barrel for an hour. Nobody comes. No gang, no boats, not even a cat. The lie that everybody HEARD hasn't brought anyone. Then the water in front of you gets up. It is an eel, as thick as the barrel, and there are blue sparks along its back. It can't have come for the gold. It must have come for you.", won: "It goes back into the green water, and all the lamps along the canal blink. You write in your notebook: “Canal: nobody. One eel. Doesn't count.” So it isn't the big room. Next, the Foghorn Tower." },
      { type: "read", at: "foghorn_tower", flag: "horn", title: "The horn and the fog", npc: { name: "The keeper of the horn", sprite: "npc_keeper" }, go: "Watch the Foghorn Tower",
        text: [`Nobody comes to the tower either. The lie on the board has brought nobody. The keeper of the horn is glad to have company. He speaks very loudly.

“THE FOG LISTENS TO THE HORN!” he shouts. “PEOPLE THINK IT'S FOR SHIPS!” He shows you a card:

ONE LONG: “I am here.”
TWO SHORT: “Wait.”
THREE SHORT, ONE LONG: “Go home.”
FOUR SHORT: “Come in.”

“LAST MONTH SOMEBODY SENT ME A NOTE AND ASKED FOR FOUR SHORT! VERY TIDY LETTERS! IT SMELLED OF FLOWERS! SO I DID IT! MUST HAVE BEEN IMPORTANT!”`,
        `You wait at the tower for an hour, but nobody comes. So nobody believed the lie on the board. The keeper of the great horn is very happy to have some company. He has worked next to it for twenty years, so he can hardly hear, and he shouts all the time.

“EVERYBODY THINKS THAT THE HORN IS FOR THE SHIPS!” he shouts. “BUT IT'S THE FOG THAT LISTENS TO IT! IT DOES WHAT THE HORN SAYS!” He shows you a card on the wall:

“One long sound: I am here.
Two short sounds: wait.
Three short sounds and a long one: go home.
Four short sounds: come in.”

“LAST MONTH SOMEBODY SENT ME A NOTE AND ASKED FOR FOUR SHORT SOUNDS! IT WAS BEAUTIFUL WRITING, AND IT SMELLED OF LAVENDER! I THOUGHT IT WAS AN OFFICIAL ORDER!”`,
          `An hour goes by at the tower, and nobody comes here either. So much for the board. The keeper of the horn is delighted to have someone to talk to. He's been standing next to it for twenty years, and he shouts.

“IT'S NOT FOR THE SHIPS!” he bellows. “EVERYBODY THINKS IT'S FOR THE SHIPS! IT'S THE FOG THAT LISTENS!” There's a card on the wall:

“One long: I am here. Two short: wait. Three short and one long: go home. Four short: come in.”

“SOMEBODY SENT ME A NOTE LAST MONTH, ASKING FOR FOUR SHORT! LOVELY TIDY WRITING! SMELT OF LAVENDER! I THOUGHT IT MUST BE OFFICIAL!”`],
        question: "Which signal makes the fog leave?",
        choices: [
          { text: "Three short, one long.", ok: true, result: "“GO HOME!” shouts the keeper, delighted. You agree on it: if you wave a lamp from the court steps, he'll do it. And you think about a nice old person who asked for the opposite. Only one place is left, the one that nobody can know about: the Tallow Works." },
          { text: "Four short.", ok: false, result: "“THAT'S ‘COME IN’!” shouts the keeper, and he laughs so hard that he hits the handle. By the time your ears work again, you have forgotten the right one. You can come back and read the card. Only one place is left, the one that nobody can know about: the Tallow Works." },
          { text: "One long.", ok: false, result: "“THAT'S ‘I AM HERE’!” shouts the keeper. “YOU DON'T WANT IT TO KNOW THAT!” He is still explaining as you go down the stairs, and you have lost the card. You can come back and read it. Only one place is left, the one that nobody can know about: the Tallow Works." },
        ] },
      { type: "fight", at: "tallow_works", foes: [springheel, cutthroat], go: "Watch the Tallow Works", text: "They are all here. Men with knives behind the barrels, and on the roof something tall with a cape and burning blue eyes, which jumps from chimney to chimney and laughs. Two people in the whole world knew about this place, and you are one of them. And the third is a coat.", won: "The thing with the blue eyes goes over the roofs in three jumps. The men with knives run the other way. One of them drops a slip of paper: “Tallow Works. Tonight. Bring everyone.” It smells of lavender. You put your hand in your pocket. Ada's note is still there, but it is folded differently." },
      { type: "read", at: "tallow_works", flag: "name", title: "The book of the lamplighters", prop: "ui_read", go: "Look at the open book at the Tallow Works",
        text: [`On a table an old book of the lamplighters is lying open. It opens at that page by itself: somebody has read it many times.

“1st of March. Lamps lit in Cooper Street: all.
2nd of March. Lamps lit in Cooper Street: none. The lamplighter didn't come back.
His sister asked for him. She was told to wait.
NAME OF THE MISSING MAN: ________”

The line is empty. Nobody filled it in, in thirty years. But next to it, in very small, tidy letters, somebody has written: “Wilfred Crake. His name was Wilfred.”

You know that writing. And you know that name, too: you have seen it on a small brass plate, next to a row of hooks.`,
        `An old book of the lamplighters is lying open on the table. When you close it, it opens again at the same page. Somebody must have read that page hundreds of times.

“1st of March. Cooper Street: all the lamps were lit.
2nd of March. Cooper Street: no lamps were lit. The lamplighter has not come back. His sister came to ask about him, and she was told to wait.
Name of the missing man: ________”

Thirty years have passed, and nobody has ever filled in the name. But somebody has written something next to it, in very small, tidy letters: “Wilfred Crake. His name was Wilfred.”

It is the same handwriting that you have seen on the notes. And you have seen the surname before, too: it is on a small brass plate at the House of the Watch, next to the hooks for the coats.`,
          `There's an old lamplighters' ledger lying open on a table. When you close it, it falls open again at the same page. Somebody must have turned to it hundreds of times.

“March 1st. Cooper Street, all lamps lit. March 2nd. Cooper Street, no lamps lit. The lamplighter has not returned. A sister came to enquire, and was asked to wait. Name of missing man:” and after that a line, with nothing on it.

Thirty years, and nobody's ever filled it in. But in the margin there's something in a tiny tidy hand. “Wilfred Crake. His name was Wilfred.”

You've had that handwriting in your pocket all week. And you've seen the surname, come to think of it, more than once. It's on a little brass plate beside a row of hooks.`],
        question: "Who can have done all this?",
        choices: [
          { text: "The sister of Wilfred Crake, who takes everybody's coat.", ok: true, result: "She reads the pockets, and she puts the orders in them, and the watchmen carry them out of the door themselves. Nobody ever mentioned her, because nobody ever saw her. You learn the name: Wilfred. And you remember some old stairs, behind the court, where they used to keep the coats that nobody came back for." },
          { text: "Ada Brandreth. She knew about the note.", ok: false, result: "It is true that she knew. But she can't have written this: she writes like a storm. This writing is small and tidy, and it is the surname on the brass plate next to the COATS. You run, and only outside do you notice that you haven't learnt his first name. You can come back and look. There are some old stairs behind the court." },
          { text: "Wilfred Crake. He must have come back.", ok: false, result: "He can't have. “His name WAS Wilfred.” It is his sister who writes, and the surname is on the brass plate next to the COATS. You run, and only outside do you notice that you aren't sure of his first name. You can come back and look. There are some old stairs behind the court." },
        ] },
      { type: "choose", at: "sealed_stair", go: "Look behind the bricks at the Sealed Stair", title: "Coats that nobody came back for", prop: "shrine",
        text: [`Two of the bricks aren't fixed. You take them out, and you look through the hole.

There are stairs, and at the bottom there is a cellar as long as a street. It is full of coats. Old coats, small coats, coats with medals. They hang there in the dark, and the fog goes in and out of the sleeves, as if somebody were breathing.

At the end there is one lamp. Next to it, on a small chair, sits the kind old lady from the entrance. She is copying a letter, with her tongue between her teeth.

She doesn't look up. “There's a terrible draught, dear,” she says. “Either come in, or put back the bricks.”`,
        `Two of the bricks are loose. You take them out and look through the hole.

There are some stairs, and at the bottom there is a cellar as long as a street, full of coats: children's coats, sailors' coats, soldiers' coats. They are hanging there in the dark, and the fog moves slowly in and out of the sleeves, as if somebody were breathing.

At the far end there is one lamp. Next to it, on a small chair, sits the kind old lady who takes the coats at the House of the Watch. She is copying somebody's letter.

She doesn't look up. “It's getting cold in here, dear,” she says. “Either come in or put the bricks back.”`,
          `Two of the bricks turn out to be only resting there. You ease them out and put your eye to the gap.

There are stairs, and at the foot of them there's a cellar as long as a street, and it's full of coats. Children's coats, sailors' coats, coats with medals on. They hang there in rows in the dark, and the fog moves in and out of the sleeves, slowly, the way you'd breathe if you were asleep.

Right at the far end there's a single lamp. The kind old lady from the entrance is sitting beside it on a small chair, copying out somebody's letter.

She doesn't raise her head. “There's a shocking draught, dear,” she says. “Come in, or else put the bricks back.”`],
        question: "You have found her. What now?",
        choices: [
          { text: "“I'll be back for my coat.”", result: "“I'm sure you will, dear,” she says. “I'll need the number.” You put back the bricks. Your hands are cold. Get ready, and come back when you feel strong enough." },
          { text: "Say nothing, and put back the bricks.", result: "You do it as quietly as you can. “Mind the second step,” says the voice behind the wall. You had forgotten the second step. Get ready, and come back when you feel strong enough." },
        ] },
    ],
    reward: { xp: 295, shards: 15, items: ["potion", "aegis"], piece: "umber_pole", best: ["amulet"] },
  },

  // Solo toca cuando la última misión ha dejado algo pendiente en la escalera tapiada.
  m11_5: {
    code: "M11-X", hunt: true, title: "Number Forty-One", kind: "Boss hunt", minutes: 15, after: ["m11_4"], bestAt: 9,
    about: "Go back to the Sealed Stair and give Umberlack its light back.",
    intro: [`Hunter,

You know now who keeps the dark in Umberlack, and where. Ada Brandreth has told nobody. She has also started to hang up her own coat.

There is nothing to find out this time. Go from the ferry to the Sealed Stair, and go in when you are ready.

If something was missing the last time, you can still look for it on the way. When you arrive, you will see a list of what helps you and what you don't have.

Take potions. Good luck, and check your pockets.`,
      `Hunter,

Now you know who has been putting out the lamps of Umberlack, and where to find them. Ada Brandreth hasn't told anybody. However, she has started to hang up her own coat.

This time there is nothing to investigate. Walk from the ferry to the Sealed Stair, and go in when you feel ready.

If there was something that you didn't manage to do last time, you can still do it on the way. When you arrive, you will see a list of the things that will help you and the things that you are missing.

Take some potions with you. Good luck, and check your pockets.`,
          `Hunter,

So now you know who's been keeping Umberlack in the dark, and where to find them. Ada Brandreth hasn't breathed a word to anyone. She has, however, begun hanging up her own coat.

There's nothing left to find out. Make your way from the ferry to the Sealed Stair, and go in when you feel ready.

If there was anything you had to do without last time, it's still out there and worth a detour. When you arrive you'll see a list of what you have on your side and what you're missing.

Take potions. Good luck, and do check your pockets.`],
    steps: [{ type: "lair", at: "sealed_stair", go: "Go to the Sealed Stair and bring back the light" }],
    reward: { xp: 260, shards: 14, items: ["potion", "amulet"] },
  },
};

// Sucesos de los puntos de Umberlack. Acertar da el premio; fallar cuesta algo de vida.
export const UMBER_EVENTS = [
  { title: "The wrong hat", npc: "npc_linus", prize: { shards: 3 },
    text: ["Two men are pulling the same hat. “It's mine!” says the tall one, whose hair is wet. “It's mine!” says the short one, whose hair is dry. It has been raining for an hour.",
      "Two men are pulling the same hat. “It's mine!” says the tall one, whose hair is completely wet. “No, it's mine!” says the short one, whose hair is perfectly dry. It has been raining for an hour.",
          "Two men have hold of the same hat. “It's mine!” says the tall one, whose hair is plastered to his head. “It's mine!” says the short one, whose hair is perfectly dry. It's been raining for the last hour."],
    question: "Whose hat is it?",
    choices: [{ text: "The short one's. He must have been wearing it.", ok: true, result: "The tall man goes red under the water. The short one gives you three shards out of the hat, where he keeps them. “It's why I don't lend it,” he says." },
      { text: "The tall one's. He must need it.", ok: false, result: "He certainly needs it. That's why he took it. The short man steps on your foot, on purpose." },
      { text: "It might be mine.", ok: false, result: "For a moment they are both on the same side. It isn't yours." }] },
  { title: "Wet paint", prop: "grave_sign", prize: { items: ["potion"] },
    text: ["There is a potion on a bench. On the bench there is also a sign: “WET PAINT”. On the sign there is a finger mark. The bench is completely dry. The sign isn't.",
      "Somebody has left a potion on a bench. There is a sign on the bench that says “WET PAINT”, and somebody has left the mark of a finger on the sign. You touch the bench, and it is completely dry. Then you look at the sign more carefully.",
          "Somebody has left a potion on a bench. A sign on the bench says “Wet Paint”, and there's a fingerprint in the middle of it. You touch the bench: bone dry. You look at the sign more closely."],
    question: "What must have happened?",
    choices: [{ text: "It's the sign that has been painted. Take the potion.", ok: true, result: "You take it, and your fingers are clean. Somewhere behind you, a sign painter who has been waiting all day says a bad word." },
      { text: "Clean the sign first.", ok: false, result: "Now you are green up to the elbow, and the paint burns. That was the idea, apparently." },
      { text: "Sit on the potion, so that nobody takes it.", ok: false, result: "You are the first person in Umberlack to have thought of that. There is a reason." }] },
  { title: "The lost passenger", npc: "npc_winnie", prize: { items: ["scroll"] },
    text: ["A pale lady asks you the way to Cooper Street. She is standing under a lamp, and she has no shadow. “I must have taken the wrong street,” she says.",
      "A pale lady stops you and asks you the way to Cooper Street. She is standing directly under a lamp, but she has no shadow. “I must have taken the wrong street again,” she says. “I always do.”",
          "A pale lady stops you and asks the way to Cooper Street. She's directly under a lamp, and there's no shadow at her feet. “I must have gone past it,” she says. “I do seem to keep doing that.”"],
    question: "What do you tell her?",
    choices: [{ text: "“Second left. It's not far. You might want to rest there.”", ok: true, result: "“How kind,” she says. “The others always run.” She gets thinner, and then there is only a glove on the ground, and in the glove there is a scroll." },
      { text: "“You must be dead!”", ok: false, result: "“There's no need to be rude,” she says, and she walks through you. It is like swallowing an icicle." },
      { text: "Run.", ok: false, result: "Everybody does. Nobody ever looks where they are going. The lamp post is very solid." }] },
  { title: "The captain's cat", prop: "ui_match", prize: { shards: 3 },
    text: ["The cat of the House of the Watch is sitting next to a broken bottle of milk. There is milk on the wall and on the ceiling. The cat's feet are clean and dry. On the roof, a pigeon is cleaning its white feet.",
      "The cat of the House of the Watch is sitting next to a broken bottle of milk. There is milk on the wall and even on the lamp, but the cat's feet are clean and dry. On the roof there is a pigeon with very white feet, and it is looking the other way.",
          "The House of the Watch's cat is sitting beside a smashed bottle of milk. There's milk up the wall, and some on the lamp. The cat's paws are quite dry. Up on the roof there's a pigeon with extremely white feet, looking the other way."],
    question: "Who did it?",
    choices: [{ text: "It can't have been the cat. It must have been the pigeon.", ok: true, result: "The cat looks at you for a long time. Nobody has ever believed it before. It goes behind a barrel, and it comes back with three shards, and puts them on your boot." },
      { text: "The cat, obviously.", ok: false, result: "That is what they always say. It has very clean feet, and very sharp ones." },
      { text: "It must have been a watchman.", ok: false, result: "“I heard that,” says a watchman. You explain. While you are explaining, the pigeon does something on your head." }] },
];
