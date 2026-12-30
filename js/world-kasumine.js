// Zona 14: The Silent Peaks of Kasumine (sin DOM). El formato está explicado en world-data.js.
// Un texto puede ser una frase o dos versiones: [fácil (A1-B1), completa (B2-C2)]. Las opciones escritas de las charlas también: { easy, full }.

const GORO = {
  name: "Goro, raftman", sprite: "npc_goro",
  persona: "The raftman of the ford. Big, sunburnt, always eating. He hates formal language: if somebody says 'Would you be so kind as to…', he thinks they are laughing at him and pushes them into the river. He likes short, friendly English: 'Hi', 'Fancy a…?', 'Can you give me a hand?', 'Cheers'. He is one of three masters who studied at the monastery and haven't spoken for nineteen years, because of a badly written note. He doesn't like to talk about it, but he will say that it said 'Do what you want'. If the player is too formal, he says the water is cold today and gives another chance.",
};
const NINEFOLD_TALK = {
  name: "Lady Ninefold", sprite: "boss_ninefold",
  persona: "A fox with nine tails in a red kimono, queen of the night market at Foxfire Crossing. The wind blew the villagers' offerings into her market and she put a price on them. She makes three offers, each charming and each with a trick: a year of the player's youth, the player's shadow, the player's last word in every argument. Whoever refuses politely, with a reason or excuse, wins her respect; a plain 'no' is an insult. After three polite refusals she gives back the offerings, because she likes good manners more than winning. Playful, elegant, dangerous.",
};
const OFUJI = {
  name: "Madam Ofuji, teahouse keeper", sprite: "npc_ofuji",
  persona: "She runs the Last Polite Teahouse and serves people as they ask: rude guests get cold tea. Very observant. Three nights ago a strange customer came after midnight: short, round, with cold shiny skin and a very old-fashioned way of speaking. He refused the tea very politely because, he said, he was already full. Steam came out of his nose. He asked the way to Umbrella Hollow, where old things go. He thanked her four times; in thirty years nobody had done that. She thinks he had only one arm, bent like a handle.",
};
const HANAE = { name: "Hanae, archer", sprite: "npc_hanae" };
const JISEN = { name: "Abbot Jisen", sprite: "npc_jisen" };
const TEAPOT = { name: "The Founder's Teapot", sprite: "npc_teapot" };

// ---------------------------------------------------------------- semijefes y boss
export const NINEFOLD = { name: "Lady Ninefold", sprite: "boss_ninefold", trait: "fierce" };
export const KANZO = { name: "Brother Kanzo, the Loud Vow", sprite: "boss_kanzo", trait: "tough" };
const OGON = {
  name: "Ogon, the Bell Without a Tongue", sprite: "boss_ogon", hp: 525, atk: 34,
  phases: [{ at: 1, shell: 0.55 }, { at: 0.67, flood: 0.08, text: "He hits the bell on his back with both fists. The sound isn't a sound, it is a wall. It picks you up and throws you against the sky.", dry: "He hits the bell on his back with both fists. You open your mouth, put your hands over your ears and bend your knees, as the guests told you, and the wall of sound goes through you and out on the other side." }, { at: 0.34 }],
  floodText: "The bell shakes the whole mountain", stunText: "“OI!” shouts Goro. “If I might have your attention,” says Hanae. Itsue says that it's urgent. He turns to one, to another and to the third, and he forgets to hit you.",
  rage: { at: 0.34, topics: [], text: "He stops shouting. He stands there in the falling petals, enormous and green, and he waits. He has waited three hundred years for somebody to say one thing. When you don't say it at once, he lifts both hands." },
  finishers: ["Would you mind + -ing", "I'd be grateful if you could…", "Thank you for + -ing"],
  mood: { offering: { stone: { hp: 0.9 }, fox: { atk: 0.9 } } },
};

const FOES = {
  scissors: ["Slit-Mouthed Woman", "slit_mouthed", "fierce"], ronin: ["Masterless Swordsman", "masterless_sword", "fierce"], hollow: ["Hollow Samurai", "hollow_samurai", "armoured"], tengu: ["Tengu Warrior", "tengu_warrior", "fierce"],
  foxfire: ["Foxfire Spirit", "foxfire_spirit"], monk: ["Vowless Monk", "vowless_monk"], kappa: ["Kappa", "kappa", "leech"], spider: ["Spider Bride", "spider_bride", "leech"],
  oni: ["Red Oni", "red_oni", "tough"], snow: ["Snow Bride", "snow_bride", "leech"],
};
const { scissors, ronin, hollow, tengu, foxfire, monk, kappa, spider, oni, snow } = FOES;

export const KASUMINE = {
  name: "The Silent Peaks of Kasumine", dungeon: "library", level: 20, map: "img/world-kasumine.png", theme: "wild", start: "petal_stairs",
  intro: "A mountain of cherry trees where the monks promised, long ago, to keep the silence. Nine nights ago something broke it. Old things have woken up, the foxes want their favours back, and everybody takes offence. Here, a word in the wrong tone can cost you a tooth.",
  points: {
    petal_stairs: { name: "The Petal Stairs", icon: "ui_home", x: 55.2, y: 88.5, text: "The only way up from the valley. There are nine hundred steps, covered in petals, and a sign that asks you to whisper." },
    minazu_village: { name: "Minazu Village", icon: "door", x: 19.8, y: 83, daily: true, foes: [snow, hollow], text: "Three streets of dark roofs. Everybody whispers here, even the dogs, who find it difficult." },
    last_teahouse: { name: "The Last Polite Teahouse", icon: "potion", x: 87.5, y: 87, daily: true, foes: [ronin], text: "A teahouse where they serve you the way you ask. If your tea is cold, think about what you said." },
    raft_ford: { name: "Raftman's Ford", icon: "well", x: 17.2, y: 65, daily: true, foes: [kappa, snow], text: "A blue river, a raft and a raftman. You can cross with him or without him. Without him it's wetter." },
    bowing_cedars: { name: "The Bowing Cedars", icon: "gate_forge", x: 14, y: 47.5, daily: true, foes: [spider, foxfire], text: "Tall trees that bend a little when somebody goes past. In the middle, a carpenter's workshop. She doesn't bend at all." },
    foxfire_crossing: { name: "Foxfire Crossing", icon: "lantern", x: 55.2, y: 62, daily: true, foes: [foxfire], text: "Four roads, four lanterns and some stone foxes. At night there is a market here. By day there are only the foxes, and the prices.",
      later: [["offering", "fox", "Four roads, four lanterns and some stone foxes. One of them winks at you. You are a customer."]] },
    umbrella_hollow: { name: "Umbrella Hollow", icon: "ui_mistakes", x: 86.5, y: 64, daily: true, foes: [scissors], text: "This is where the old things go when nobody uses them: umbrellas, sandals, a clock. Some of them turn round to look at you." },
    monastery_court: { name: "The Court of the Held Breath", icon: "shrine", x: 87.5, y: 44.5, daily: true, foes: [monk], text: "The court of the monastery. The monks only say what is necessary. Good morning, they have decided, is not." },
    lending_house: { name: "The Lending House", icon: "ui_read", x: 92, y: 28.5, daily: true, foes: [hollow], text: "The storehouse of the monastery. Everything can be borrowed, and everything is written down." },
    empty_range: { name: "The Empty Range", icon: "ui_match", x: 55.2, y: 28.5, daily: true, foes: [tengu, monk], text: "Five targets for archery, and not one arrow. The targets look nervous all the same.",
      later: [["scrap", "reconcile", "Five targets for archery, and three old people having a picnic in front of them. They are arguing, very happily."]] },
    hundred_stones: { name: "The Hundred Stones", icon: "ui_mistakes", x: 16, y: 18, daily: true, foes: [oni, spider], text: "A hillside of old stones where people leave presents for the dead. Every stone has a name except one." },
    unspoken_summit: { name: "The Unspoken Summit", icon: "trap", over: "shrine", x: 55.7, y: 8.5, lair: true, text: "The top of the mountain. There is a great wooden frame with an old bell in it, too small for the frame. Nobody has spoken here for centuries.",
      later: [["last", "sorry", "The top of the mountain. Somebody very large is looking at the snow, with great attention. When you say good morning, the whole valley hears the answer."], ["last", "silence", "The top of the mountain. It is perfectly quiet. You catch yourself listening."]] },
    three_lanterns: { name: "The Lower Crossroads", x: 55.2, y: 77, fork: true, text: "The petals here don't fall. They go up, slowly, one after another, as if they had forgotten something at the top." },
  },
  // Caminos: [de, a, puntos pequeños entre medias, trazado en píxeles del mapa de 384x512].
  roads: [
    ["petal_stairs", "three_lanterns", 0], ["three_lanterns", "minazu_village", 1, [[140, 388]]], ["three_lanterns", "last_teahouse", 1, [[272, 396]]], ["three_lanterns", "foxfire_crossing", 0], ["foxfire_crossing", "raft_ford", 1, [[142, 320]]],
    ["raft_ford", "minazu_village", 0], ["raft_ford", "bowing_cedars", 0], ["bowing_cedars", "empty_range", 1, [[118, 190]]], ["foxfire_crossing", "empty_range", 1], ["foxfire_crossing", "umbrella_hollow", 1], ["foxfire_crossing", "monastery_court", 1, [[284, 272]]],
    ["last_teahouse", "umbrella_hollow", 0], ["umbrella_hollow", "monastery_court", 0], ["monastery_court", "lending_house", 0], ["lending_house", "empty_range", 1, [[282, 164]]], ["empty_range", "hundred_stones", 1, [[136, 146]]], ["hundred_stones", "unspoken_summit", 1, [[138, 58]]],
  ],
  quests: ["m14_1", "m14_2", "m14_3", "m14_4", "m14_5"],
  elites: [
    { ...NINEFOLD, at: "foxfire_crossing", text: "“Good evening,” says a lady with nine tails and a golden fan. “I couldn't help noticing that you have a very nice name. Would you consider parting with it?” She smiles with rather too many teeth. You can say that you'd love to, but that unfortunately you're using it. Or you can take out your sword, which is at least clear." },
    { ...KANZO, at: "empty_range", text: "An enormous monk is sitting in front of the targets, with his hand over his mouth. He promised to be silent for ever, and he broke his promise once, with one word. It knocked down a temple. Now he takes his hand away, very slowly, and breathes in. You can bow and leave him in peace. Or you can find out what the word was." },
  ],
  lair: { at: "unspoken_summit", after: "m14_4", foe: OGON, power: 1.38, go: "Climb up to the Unspoken Summit",
    pending: "The mountain shakes every night because of the one who shouts at",
    text: "The petals go up past you, faster and faster. He is sitting under the empty frame with his back to you. He is as big as the monastery gate, and he is green, like old bronze. On his back there is a bell with a crack in it. There is nothing inside the bell.",
    warning: "This fight is much harder than anything else in Kasumine, and almost nobody wins the first time. If you fall, you wake up in Vell.",
    prep: {
      name: { effect: "shell", at: "hundred_stones", yes: "You know his title, and how to use it. When you say it properly, he forgets to hide behind the bronze.", no: "His skin is bronze, and blows ring on it and do nothing. On the Hundred Stones it says how people used to speak to him.", again: "Read the pact again", text: "The oldest stone is at the top of the hill, under a cushion of moss. You kneel, and you clean the letters with your sleeve.", won: "“Honoured Watchman.” You say it aloud, once, and somewhere above you something stops shouting for a moment.", lost: "You say it in the tone that people use with waiters. The stone falls on your foot. It is quite a formal stone." },
      ears: { effect: "flood", at: "last_teahouse", yes: "You know what to do when he hits the bell: mouth open, hands on your ears, knees bent.", no: "When he hits the bell, the sound can throw a horse. At the Teahouse there are people who have heard it from close by.", again: "Ask the guests again", text: "The guests of the Teahouse are still there. They are still speaking too loudly. You ask them very politely to go over it again.", won: "Mouth, ears, knees. You practise it together, all six of you. Madam Ofuji pretends that she hasn't seen anything.", lost: "You ask with your mouth full. The tea is cold, and so is the towel, and it arrives from some distance." },
      masters: { effect: "stun", when: ["scrap", "reconcile"], yes: "Goro, Itsue and Hanae have come up with you. They are all going to speak to him at the same time, each in their own way. When he gets angry he won't know who to listen to, and he will lose a blow.", no: "You are alone. The three masters could have helped you, but they'd have to be in the same place, and they still aren't speaking." },
      offering: { when: ["offering", "stone"], yes: "At the foot of the frame there is a small present, with a card: “Thank you, and sorry it took us so long.” He has read it. He isn't as angry as he was, and he is weaker.", no: "The foxes have the card that was meant for him. But a debt is a debt, and they have put nine blue lights around you: every blow hurts less." },
    },
    end: { save: "last", npc: { name: "Ogon", sprite: "boss_ogon" },
      text: [`He falls to his knees, and the whole mountain says “bong”.

“Three hundred winters,” he says. Now that he isn't shouting, his voice is deep and beautiful. “When the snow was going to fall, I rang. They ran, and they lived. I liked it. I was good at it.

“Then the new monks came. They wanted to sleep. They came up here one afternoon and took out the tongue of the bell. They didn't ask me. They didn't tell me. They said that the MOUNTAIN wanted silence.” He touches the empty bell. “Nobody even said ‘thank you, that will be all’.”

Behind you there are steps. Abbot Jisen has come up the whole mountain, by himself, in his socks. In his arms he has something long, made of iron, wrapped in silk. It is a bell's tongue. He has known where it was for sixty years.

He opens his mouth. He looks at you. He doesn't know how to begin.`,
      `He falls to his knees, and the whole mountain makes a sound like a bell.

“For three hundred winters,” he says, and when he isn't shouting his voice is deep and soft, “I could feel in my feet when the snow was going to fall down the mountain. Then I rang my bell, and the people in the village ran to a safe place. That was my job. I was good at it, and I think that I was happy.

“Then some new monks came, who wanted to sleep at night. One afternoon they came up and took out the tongue of my bell, the piece inside that makes the sound. That was bad, but the worst thing was that they didn't even ask me. And then they told everybody that the mountain wanted silence.” He touches the inside of the bell. “If they had only said ‘Thank you, we don't need you any more’, I would have accepted it.”

Somebody is coming up the path. It is Abbot Jisen, the head of the monastery, who is eighty. He has climbed all the way alone, in his socks. He is carrying something long and heavy, wrapped in silk: the tongue of the bell. He has hidden it for sixty years.

He opens his mouth, but no words come out. He looks at you. He doesn't know how to begin.`,
          `He goes down on his knees, and the entire mountain says “bong”.

“Three hundred winters,” he says. When he isn't shouting he's got a voice like a cello. “I'd feel it in my feet when the snow was getting ready to go, and I'd ring, and they'd run. That was all there was to it. I was good at it. I believe I was happy.

“And then we had some new monks, who wanted their sleep. They came up one afternoon and took the tongue out. It isn't that they did it. It's that they never so much as knocked. They gave out that the mountain had asked for silence.” He runs a thumb round the inside of the bell. “I'd have settled for ‘Thank you, that will be all.’”

There's somebody on the path behind you. It's Abbot Jisen, who's eighty, and who has climbed the whole way alone, in his socks. He's carrying something long and heavy, done up in silk. It's a bell's tongue. He's known where it was for sixty years.

He opens his mouth, and nothing comes. He looks round at you. He hasn't the least idea how to start.`],
      question: "What do you do?",
      choices: [
        { id: "sorry", text: "Whisper to him: “We should have asked. We should have thanked you.”", result: "The abbot says it. He says it badly, and then he says it again, better, and then he bows until his forehead is in the snow. For a long time nobody moves. Then two green hands take the iron, as carefully as an egg, and there is a small click. That night the whole valley wakes up. One note, low and round, like the moon. Everybody in Minazu gets out of bed and goes outside. Then the snow comes down, exactly where the houses would have been full of people. In the morning there are four hundred presents on the summit. Most of them are cakes.", gift: { shards: 11, items: ["amulet"] } },
        { id: "silence", text: "Take the iron from him, and end it.", result: "It is quick. When it is over the petals stop in the air, and then they come down, all together, like ordinary petals. The abbot thanks you formally. The silence comes back, and it is perfect. The monks sleep well. In Minazu they sleep less. All winter, people wake up in the middle of the night, and lie there, and listen, and nobody tells them if they should run.", gift: { shards: 19 } },
      ] },
  },
};

export const KASUMINE_QUESTS = {
  m14_1: {
    code: "M14-1", bestAt: 5, title: "Three Ways to Say Please", kind: "Good manners", minutes: 15,
    about: "The monastery won't open its doors until three masters say that you know how to speak.",
    intro: [`Hunter,

On the mountain of Kasumine there is a monastery, and its doors are closed. Something has started to shout on the summit every night. The monks could tell us what it is. But they don't receive anybody who hasn't got good manners.

You need three people to speak for you. They are three old masters who live on the mountain: a raftman, a carpenter and an archer. If all three say that you know how to speak, the doors will open.

There is a problem. Each of them thinks that there is only ONE correct way to speak, and that the other two are wrong. What pleases the first will offend the second.

So don't learn how to be polite. Learn WHO you are speaking to.`,
      `Hunter,

There is a monastery on the mountain of Kasumine, and its doors are closed. Every night something roars on the top of the mountain, and if anybody knows what it is, it is the monks. But they don't let in people who have bad manners.

So you need three people to speak for you. Three old masters live on the mountain: a raftman, who takes people across the river; a carpenter; and an archer, who shoots with a bow. If all three say that you know how to talk, the monks will let you in.

Be careful: the three of them can't stand each other. Each one thinks that there is only one correct way of speaking, and it is never the same way. A sentence that the archer would love will make the raftman throw you into the river.

So the secret is not to be as polite as possible. The secret is to notice who you are talking to.`,
          `Hunter,

There's a monastery on Kasumine, and it's shut. Something has taken to roaring on the summit every night, and if anybody knows what it is, it's the monks. They don't, however, admit persons without manners.

What you need is three people to vouch for you. There are three old masters living on the mountain, a raftman, a carpenter and an archer, and if they'll all say that you know how to talk, they'll let you in.

I'd better warn you that they can't stand one another. Each of the three is convinced that there's just one proper way of speaking, and it's never the same one. A phrase that would charm the third will get you thrown in the river by the first.

It isn't a question of being as polite as possible, in other words. It's a question of noticing who's in front of you.`],
    steps: [
      { type: "read", at: "petal_stairs", title: "The sign on the stairs", prop: "ui_read", go: "Read the sign on the Petal Stairs",
        text: [`Nine hundred steps. On the first one there is a sign:

“TO OUR GUESTS:
We would be grateful if you could speak quietly.
Would you mind taking off your shoes?
You might like to leave a coin.
(If this is too much trouble, we quite understand.)”

You go up. On step two, an old woman stops you, and points at your feet with her stick. She isn't smiling.`,
        `There are nine hundred steps, and at the bottom there is a sign.

“To our honoured guests. We would be very grateful if you could speak quietly. Might we ask you to take off your shoes? You may wish to leave a small coin. If any of this is a problem, we completely understand.”

It sounds very gentle, so you start to climb. On the second step an old woman stops you with a stick. She points at your boots, and she isn't smiling at all.`,
          `There are nine hundred steps, and at the bottom of them there's a notice.

“To our honoured guests. We should be most grateful if you would keep your voices down. Might we trouble you to remove your shoes? You may care to leave a small coin. If any of this should be inconvenient, we entirely understand.”

It couldn't be more charming, and you start up the stairs. You've got as far as the second one when an old woman bars your way with a stick. She points it at your boots. She isn't smiling at all.`],
        question: "What did the sign really mean?",
        choices: [
          { text: "Speak quietly, take off your shoes and leave a coin. All of it.", ok: true, result: "On this mountain “you might like to” means “do it now”. You take off your boots, you leave a coin, and you whisper good morning. The old woman's face opens like a window. “The raftman is at the ford,” she whispers. “And please, NOT like that with him.”" },
          { text: "It is only a suggestion.", ok: false, result: "That's how it LOOKS. Here, the softer the words, the harder the order! The stick explains it to you, on the ankle. You take off your boots and leave two coins. “The raftman is at the ford,” she whispers. “And please, not all that politeness with HIM.”" },
          { text: "They'd like you to go home.", ok: false, result: "Not yet. “Would you mind…?” means “DO it”: shoes off, coin down, quiet voice. The softer the words, the harder the order. The stick explains it to you, on the ankle. “The raftman is at the ford,” she whispers. “And please, not all that politeness with HIM.”" },
        ] },
      { type: "talk", at: "raft_ford", npc: GORO, go: "Speak to the raftman at Raftman's Ford",
        scene: "On the bank of a river. The raftman Goro hates formal language: he thinks that it is mockery. The player needs him to help, and has to speak to him in a relaxed, friendly, informal way.",
        open: ["A big man is lying on a raft, with a rice ball in each hand. He opens one eye. “If you say ‘Would you be so kind’,” he says, “you're going in the river.”",
          "A big man is lying on a raft, a flat boat made of logs, with a ball of rice in each hand. He opens one eye. “I'm telling you now,” he says. “If you say ‘Would you be so kind’, you go in the river.”",
          "There's a big man stretched out on a raft with a rice ball in either hand. One eye opens. “I'll tell you now,” he says. “First ‘Would you be so kind’, and you're in the drink.”"],
        goals: [
          { id: "hi", text: "Say hello, in a relaxed way", rule: "The player has greeted him informally." },
          { id: "help", text: "Ask him to take you across, without ceremony", rule: "The player has asked for help or a ride in informal English." },
          { id: "others", text: "Ask why he doesn't speak to the other two", rule: "The player has asked about the other masters or the quarrel." },
        ],
        script: [
          { say: ["He waits. The river waits too.", "He waits, and keeps eating. The river seems to be waiting too.",
          "He waits, chewing. The river seems to be holding its breath."], options: {
            easy: [
              { text: "“Hi! Nice raft.”", ok: true, why: "Short, friendly, informal. He moves over a little." },
              { text: "“Good afternoon, sir. It is an honour.”", ok: false, why: "The grammar is perfect, but it's formal, and he hates that. Look at the river. “Hi!” is enough." },
              { text: "“Hi! It's nice raft.”", ok: false, why: "“A nice raft” or, very informal, only “Nice raft.”" }],
            mid: [
              { text: "“Hi there! I like your raft.”", ok: true, why: "A short, friendly greeting, as you talk to a friend." },
              { text: "“Good day, sir. What a distinguished vessel.”", ok: false, why: "Far too formal for him: into the river." },
              { text: "“Hi! I like you raft.”", ok: false, why: "The possessive is “your”, not “you”." }],
            full: [
              { text: "“All right? Any of that going spare?” (You look at the rice.)", ok: true, why: "“All right?” is a greeting. “Going spare”: that nobody is using." },
              { text: "“I trust I find you well. Might there be some rice to spare?”", ok: false, why: "Correct, and much too formal: he is already taking off your hat. “All right? Any of that going spare?”" },
              { text: "“All right? Any of that going to spare?”", ok: false, why: "“Going spare”, without “to”." }] } },
          { say: ["He laughs, and throws you a rice ball. “Sit down, then. What are you after?”", "He laughs loudly and throws a ball of rice at your head. “Sit down,” he says. “So, what do you want?”",
          "There's a bark of laughter, and a rice ball comes flying at your head. “Park yourself,” he says. “What are you after, then?”"], options: {
            easy: [
              { text: "“Can you take me across? I'll help you with the rope.”", ok: true, why: "“Can you…?” between friends. And an offer." },
              { text: "“Can you to take me across? I'll help you with the rope.”", ok: false, why: "After “can”, no “to”: “Can you take me…?”" },
              { text: "“Would you be so kind as to take me across?”", ok: false, why: "Splash. The grammar was perfect, but not for HIM: “Can you take me across?”" }],
            mid: [
              { text: "“Can you take me across? I'll help you with the rope.”", ok: true, why: "“Can you…?” is a normal, friendly way to ask." },
              { text: "“Can you to take me across? I'll help you with the rope.”", ok: false, why: "After “can” we use the verb without “to”." },
              { text: "“Would you be so kind as to convey me across?”", ok: false, why: "Too formal for him: he thinks that you are laughing at him." }],
            full: [
              { text: "“Any chance of a lift? I'll give you a hand with the rope.”", ok: true, why: "“Any chance of…?”: very informal. “A lift”: a free ride." },
              { text: "“Any chance to a lift? I'll give you a hand with the rope.”", ok: false, why: "“Any chance OF a lift?”" },
              { text: "“I was wondering whether you could possibly convey me across.”", ok: false, why: "Splash. Perfect English, wrong man. “Any chance of a lift?”" }] } },
          { say: ["You pull the rope together. “You're all right,” he says. “I'll tell the monks. But don't go to Hanae and say ‘Hi’. She'll put an arrow in you. If she had one.”", "You both pull the rope together. “You're all right,” he says. “I'll speak to the monks for you. But don't say ‘All right?’ to Hanae, the archer. She would shoot you, if she still had any arrows.”",
          "You haul on the rope side by side. “You'll do,” he says. “I'll put in a word. Only don't go saying ‘All right?’ to Hanae. She'd have an arrow through you. If she still kept any.”"], options: {
            easy: [
              { text: "“Why don't you guys talk to each other?”", ok: true, why: "“You guys”: informal, for a group. And a negative question with “don't”." },
              { text: "“Why you guys don't talk to each other?”", ok: false, why: "“Don't” goes before the subject: “Why don't you guys talk…?”" },
              { text: "“Why don't you guys talk each other?”", ok: false, why: "“Talk TO each other.”" }],
            mid: [
              { text: "“Why don't you three talk to each other?”", ok: true, why: "“Why don't…?” asks for a reason." },
              { text: "“Why you three don't talk to each other?”", ok: false, why: "In a question “don't” goes before “you”." },
              { text: "“Why don't you three talk each other?”", ok: false, why: "The verb needs “to”: “talk to each other”." }],
            full: [
              { text: "“What's up with you three, anyway?”", ok: true, why: "“What's up with…?”: what's the problem. “Anyway”: changing the subject, casually." },
              { text: "“What's up to you three, anyway?”", ok: false, why: "“What's up WITH you three?”" },
              { text: "“Might one enquire as to the origin of the dispute?”", ok: false, why: "You are now swimming. Perfect, and terrible. “What's up with you three, anyway?”" }] } },
        ],
        end: ["Goro stops chewing. “Nineteen years ago,” he says. “We were friends, the three of us. There was a note on my door. It said: ‘DO WHAT YOU WANT.’ Just that!” He throws a piece of rice to a fish. “I don't know who wrote it. I didn't ask. If that's how they talk to me!” He pushes you off the raft, but on the right side of the river. “Say hi to Itsue,” he says. “No. Don't.”",
          "Goro stops eating. “Nineteen years ago we were best friends,” he says. “Then one day I found a note on my door. It said: ‘Do what you want.’ Only that. Do what you want!” He throws a grain of rice to a fish. “I never asked which of them wrote it. If they talk to me like that, I don't want to talk to them.” He pushes your raft towards the other side. “Say hello to Itsue for me,” he says. “No. Don't.”",
          "Goro stops chewing. “Nineteen years back,” he says. “Thick as thieves, we were. And one day there's this note stuck on my door. ‘Do what you want.’ That's all it said. Do what you want!” He flicks a grain of rice to a fish. “I never asked which of them it was. If that's how they want to talk to me, they can whistle for it.” He shoves you off, though on the right bank. “Say hello to Itsue,” he says. “No. Don't.”"],
        fail: "Goro puts his foot on the edge of the raft and pushes. It leans. “Water's cold today,” he remarks. “Have another go. And talk normal.”" },
      { type: "read", at: "bowing_cedars", title: "A letter to a client", npc: { name: "Itsue, carpenter", sprite: "npc_itsue" }, go: "Help the carpenter at the Bowing Cedars",
        text: [`“You can write? Good,” says the carpenter. She doesn't look up. “A client hasn't paid me for a door. It's three months late. I've written him a letter.” It says:

“YOU THIEF! PAY ME OR I'LL COME AND TAKE BACK MY DOOR WITH YOUR HEAD IN IT!”

“It's how I feel,” she says. “But I want the MONEY. And I want him to buy a window next year.

“I don't want slang, and I don't want poetry. I want it clear, correct and professional.”`,
        `“Can you write? Good, that will save time,” says Itsue, the carpenter, while she works on a piece of wood. “A client has owed me money for a door since the spring. I have written a letter.”

She has. It says: “You thief! Pay me, or I will come and take that door, and I won't close it!”

“That is how I feel,” she says. “But what I want is the money. And I want him to order windows next year. So the letter must be clear, correct and serious: no insults, no slang, and no beautiful phrases either. You would be surprised how few people can do that.”`,
          `“You can write, can you? That'll save time,” says the carpenter, planing away. “I've a client who's owed me for a door since the spring. I've drafted something.”

She has indeed. “You thieving toad! Pay up, or I shall come round and fetch that door, and it won't be shut at the time!”

“That's how I feel about it,” she says. “But what I want is the money. And I'd like him back next year for the windows. So no slang, if you don't mind, and none of your flowers either. Clear, correct, businesslike. You'd be amazed how few people can do it.”`],
        question: "Which letter do you write?",
        choices: [
          { text: "“I am writing about the door delivered in March. I would appreciate payment by Friday.”", ok: true, result: "She reads it twice. “No insults, no kisses,” she says. “And there's a DATE.” It is the nicest thing she has said for years. She plants a stamp on it. “I'll tell the monks,” she says. “If you see the other two, tell them that I'm very well. No. Tell them that I'm very BUSY.”" },
          { text: "“Hey! Remember my door? Pay me when you can, OK? Cheers!”", ok: false, result: "“When he CAN?” says Itsue. “He'll never can!” You're writing to a client, not to a cousin! She does it herself, with you holding the ink: “I would appreciate payment by Friday.” There. She puts a stamp on it. “You learn, at least,” she says. “I'll tell the monks.”" },
          { text: "“O noble sir, forgive this humble carpenter for disturbing your precious peace…”", ok: false, result: "“Humble?” says Itsue. “HE owes ME!” She does it herself, with you holding the ink: “I would appreciate payment by Friday.” Clear, correct, and no kneeling. She puts a stamp on it. “You learn, at least,” she says. “I'll tell the monks.”" },
        ] },
      { type: "fight", at: "minazu_village", foes: [snow], go: "Take the letter to the client in Minazu Village", text: "The client lives in the last house. The door is beautiful. It is also covered in ice, and it is only September. Somebody is standing in front of it: a woman in white, with white hair, and so cold that your eyelashes stick together. “Would you hold my baby for a moment?” she asks sweetly. There isn't a baby. There is only a lot of snow, in the shape of one.", won: "She melts away under the door, and she says sorry for the wet floor, which is polite of her. The client comes out with his hands up and with a purse in one of them. He pays. He asks if she makes windows. Now there is only the archer." },
      { type: "read", at: "empty_range", title: "The archer's question", npc: HANAE, go: "Ask for an audience at the Empty Range",
        text: [`Hanae is sitting very straight in front of five targets. There isn't an arrow in the whole place. She doesn't turn her head.

“An arrow that you don't shoot also points at something,” she says. “It is the same with words. You wish to ask me for something. Ask.”

You want her to speak for you to the monks. You have been told that she once sent away a prince, because he said “please” too loudly.`,
        `Hanae, the archer, is sitting very straight in front of five targets. There are no arrows anywhere. She doesn't turn her head.

“An arrow that you do not shoot is still pointing at something,” she says. “A request is the same. I think that you have one. I am listening.”

You want her to speak to the monks for you. People say that she once sent a prince away because his “please” was too loud.`,
          `Hanae sits before five targets with a very straight back. There's not an arrow to be seen anywhere. She doesn't turn her head.

“An arrow that one doesn't loose is still aimed at something,” she says. “So it is with a request. I believe that you have one. I am listening.”

What you want is for her to put in a word for you with the monks. They say that she once dismissed a prince, on the grounds that his “please” had been audible from the gate.`],
        question: "How do you ask?",
        choices: [
          { text: "“I was wondering whether you might consider speaking to the abbot.”", ok: true, result: "It doesn't ask. It hardly even points. Hanae bows her head by the width of a finger. “It would be a pleasure,” she says. Then she is silent for some time. “You came by way of the ford,” she says. “Is he… I trust that he is eating?”" },
          { text: "“Can you talk to the abbot for me?”", ok: false, result: "There isn't an arrow in the place, and yet you feel exactly where it has hit you. “I was WONDERING,” says Hanae, to the targets, “whether you MIGHT CONSIDER…” You repeat it after her. She bows her head by the width of a finger. “You came by way of the ford,” she says. “I trust that he is eating?”" },
          { text: "“You must speak to the abbot, please.”", ok: false, result: "“Must”! One of the targets falls over by itself. “I was WONDERING,” says Hanae, “whether you MIGHT CONSIDER…” You repeat it after her. She bows her head by the width of a finger. “You came by way of the ford,” she says. “I trust that he is eating?”" },
        ] },
      { type: "choose", at: "empty_range", save: "scrap", go: "Decide what to do about the old note", npc: HANAE,
        text: [`Three masters have spoken for you. The doors are open. You could go.

But you take a piece of paper from your pocket and write what Goro told you: DO WHAT YOU WANT.

Hanae looks at it for a long time. She goes white. “I wrote that,” she says. “He'd asked if he should leave the monastery and buy a raft. I wrote: ‘PLEASE do whatever your heart tells you, and know that we will miss you.’ But my ink had frozen. I had only a little. So I made it short.”

Nineteen years.

“I might show you something,” she adds, more quietly. “The shot that has no arrow. I have never taught it to anybody. The other two would never forgive you.”`,
        `Now all three masters are on your side. The doors are open, and you could go.

But you take a small piece of paper, write on it the words that Goro told you, “Do what you want”, and put it in front of her.

Hanae is silent for a long time, and her face is white. “I wrote that,” she says. “He had asked us if he should leave the monastery and buy that silly raft. I wanted to write: ‘Please do what your heart tells you, and know how much we will miss you.’ But it was winter, and my ink was frozen. There was only a very little. So I made it short.”

Nineteen years.

“There is something else that I could show you,” she says after a while. “The shot without an arrow. I have never taught it to anybody. But if I teach you, the other two will never speak to you again.”`,
          `That's three out of three. The doors are open, and there's nothing to keep you.

But you find a scrap of paper in your pocket and write on it what Goro told you. “Do what you want.” You lay it down in front of her.

It's a long time before Hanae speaks, and there's no colour in her face when she does. “That was me,” she says. “He'd asked us whether he ought to leave the monastery and buy that absurd raft. I meant to write, ‘Please do whatever your heart tells you, and know how very much we shall miss you.’ But it was January, and my ink had frozen. There was about a thimbleful. So I made it brief.”

Nineteen years.

“There's something else that I might show you,” she says presently. “The shot without an arrow. I've never taught it. I ought to say that the other two would never speak to you again.”`],
        question: "What do you choose?",
        choices: [
          { id: "reconcile", text: "Help her write the note again, with enough ink.", result: "It takes four pages. You carry it down yourself. Goro reads it sitting on his raft, with a rice ball in his hand, and he forgets to eat it. Then he unties the rope. That evening three old people are sitting in front of the targets. “You could have ASKED!” says Hanae. “You could have bought more INK!” says Goro. Itsue says nothing. She has brought a bench that she made nineteen years ago. It has three places.", gift: { shards: 6 } },
          { id: "secret", text: "Ask her to teach you the shot without an arrow.", result: "She teaches you all night. You breathe in, you look at the target, and you don't do it. On the hundredth time the target falls over. “Yes,” says Hanae. In the morning the raft is on the other side of the river, and it stays there. In the workshop somebody shuts the door. It is a very well-made door.", gift: { items: ["amulet", "scroll"] } },
        ] },
    ],
    epilogueOn: "scrap",
    epilogue: { reconcile: "The doors of the monastery are open to you. In front of the Empty Range, three old people are arguing about whose fault it was. They have been at it since yesterday, and nobody wants to go home.", secret: "The doors of the monastery are open to you. You know something that only one other person in the world knows. You walk round by the bridge." },
    reward: { xp: 205, shards: 9, items: ["potion", "scroll"], piece: "kasumine_bracers", best: ["aegis"] },
  },

  m14_2: {
    code: "M14-2", bestAt: 6, title: "Offerings to the Wrong Address", kind: "Lost property", minutes: 15,
    about: "The wind has mixed up the presents for the spirits. Find out who each one is for from the way it's written.",
    intro: [`Hunter,

In the village of Minazu people leave presents on the Hundred Stones, for the spirits of their dead. A cake, a letter, a pair of socks. The spirits are quiet, and everybody sleeps.

Last week a great wind came down from the summit and blew all the presents away. Some of them have come back. But on the wrong stones.

You can imagine it. A judge has received a joke. A mother-in-law has received a love letter. The spirits are extremely offended, and at night the doors open and shut by themselves.

Find the presents that are still missing, and put each one in its place. There are no names on them. But if you read them carefully, you'll see: we don't write to everybody in the same way.`,
      `Hunter,

In Minazu, the village, people leave small presents for the dead on a hill called the Hundred Stones: a cake, a letter, a pair of socks. Then the spirits are happy and everybody can sleep.

Last week a very strong wind came down from the top of the mountain and blew the presents everywhere. People have put many of them back, but often on the wrong stones.

So a judge has received a funny poem, and somebody's mother-in-law has received a love letter. The spirits are very angry, and all night the doors in the village open and close by themselves.

Find the presents that are still missing and take them to the right stones. They have no names on them. However, you don't write to your best friend in the same way as to a judge, and you can usually see the difference.`,
          `Hunter,

It's the custom in Minazu to leave little presents for the dead on what they call the Hundred Stones: a cake, a letter, a pair of socks. The spirits are content with that, and everyone gets a night's sleep.

Last week something sent a gale down off the summit, and there were offerings all over the mountain. A good many have been put back, by well-meaning people, on the wrong stones.

You can picture the results. There's a judge who's been sent a limerick. Somebody's mother-in-law has had a love letter. The dead are beside themselves, and all night long the doors in the village open and shut on their own.

I'd like you to find the ones that are still missing, and see that they get to where they were going. There aren't any names on them. Then again, you don't write to your best friend as you'd write to a judge, and it generally shows.`],
    steps: [
      { type: "read", at: "minazu_village", title: "What they lost", npc: { name: "Sayo, head of the village", sprite: "npc_sayo" }, go: "Ask the people of Minazu what they have lost",
        text: [`Everybody whispers at the same time. Sayo, the head of the village, writes a list:

“OLD KENJI: a letter to JUDGE MORITA, who saved his farm.
YOUNG RIN: a note for her friend TAMA. They used to steal pears together.
MRS OKU: something for her MOTHER-IN-LAW. They never liked each other.”

“And there was one more,” whispers Sayo. “A small box, with a card. Nobody here had left it. We don't know who it is from, and we don't know who it is for.”`,
        `They all start whispering at the same time. Sayo, the head of the village, writes it all down.

“Old Kenji lost a letter for Judge Morita, who helped him to keep his farm. Young Rin lost a note for her friend Tama, who died. They used to steal pears together. Mrs Oku lost a present for her husband's mother, who is dead. The two women didn't like each other very much.”

“There was one more,” whispers Sayo. “A little box with a card. None of us left it there. We don't know who it is from, or who it is for.”`,
          `They all start whispering at once, and it's like being inside a kettle. Sayo, the headwoman, gets it down on paper.

“Old Kenji: letter, for Judge Morita, who let him keep his farm. Young Rin: a note for her friend Tama. (They'd go after pears together. Other people's pears.) Mrs Oku: something for her late mother-in-law. They had never what you'd call hit it off.”

“There was another one,” whispers Sayo. “It was a little box with a card on it. None of us left it. We've no idea who it's from. For that matter we've no idea who it's for.”`],
        question: "How will you know which is which?",
        choices: [
          { text: "By the tone: respectful, funny, or a little cold.", ok: true, result: "A judge, a friend and a mother-in-law. Three people, and three quite different ways of saying “I miss you”, or of not saying it. Sayo gives you a basket. “One of them fell in the river,” she whispers. “I heard it splash. It sounded offended.”" },
          { text: "By the size of the present.", ok: false, result: "Mrs Oku's is the biggest. It's so that nobody can say anything. No: read HOW they are written! You speak to a judge in one way, to a friend in another, and to your mother-in-law very carefully. Sayo gives you a basket. “One of them fell in the river,” she whispers." },
          { text: "By asking the spirits.", ok: false, result: "They aren't speaking to anybody at the moment. No: read HOW they are written! You speak to a judge in one way, to a friend in another, and to your mother-in-law very carefully. Sayo gives you a basket. “One of them fell in the river,” she whispers." },
        ] },
      { type: "fight", at: "raft_ford", foes: [kappa], go: "Get the offering out of the river at the ford", text: "Something green is sitting on a rock in the middle of the river, reading a letter. It has a shell on its back and a dish of water on its head. “Excuse me,” it says, very correctly. “I am in the middle of a paragraph.” When you hold out your hand for the letter, it bows. Then it pulls you in.", won: "You remember what your grandmother said, and you bow, very low. It is polite, so it bows back, and all the water runs out of its head. It sits down, quite weak. “Well played,” it says. It gives you the letter: “Honoured Judge, I remain, with the deepest respect…” So that is one. The others, says the kappa, flew to the crossroads. Where there are prices." },
      { type: "talk", at: "foxfire_crossing", npc: NINEFOLD_TALK, go: "Get back the offerings at Foxfire Crossing",
        scene: "At a night market run by foxes. Lady Ninefold, a fox with nine tails, has the lost offerings on her stall. She makes the player three charming offers with a trick in them, and the player has to refuse each one politely, without saying a plain no.",
        open: ["Blue lights come on, one after another. “A customer!” says a lady with nine tails. On her table there are two small presents. “They're yours,” she says. “For almost nothing. Shall we say, one year of your youth?”",
          "Blue lights appear, one after another, along a row of market stalls. “A customer!” says a lady with nine fox tails, very happy. There are two small packets on the table in front of her. “Of course you can have them. I will ask for almost nothing. Shall we say one year of your youth?”",
          "Blue lights are coming on, one after another, along a row of stalls. “A customer,” says a lady with nine tails, delighted. Two little parcels are lying on the table before her. “But of course you may have them. I'd be asking next to nothing. Shall we say a year of your youth?”"],
        goals: [
          { id: "one", text: "Refuse the first offer politely", rule: "The player has politely refused to give a year of youth, with an excuse or a reason." },
          { id: "two", text: "Refuse the second offer politely", rule: "The player has politely refused a second offer." },
          { id: "three", text: "Refuse the third, and ask for the presents", rule: "The player has politely refused a third offer or politely asked for the offerings back." },
        ],
        script: [
          { say: ["“You'd hardly notice. Most people waste it.”", "“You will not even miss it. You should see how people waste it.”",
          "“You'd scarcely miss it. You should see what people do with them.”"], options: {
            easy: [
              { text: "“That's very kind, but I'm afraid I need it.”", ok: true, why: "“I'm afraid”: here, it means “I'm sorry, but”. A perfect soft no." },
              { text: "“That's very kind, but I'm afraid of it.”", ok: false, why: "“I'm afraid of it”: me da miedo. The polite no is “I'm afraid I need it.”" },
              { text: "“No.”", ok: false, why: "The lights go red. A plain “no” is an insult here: “That's very kind, but I'm afraid…”" }],
            mid: [
              { text: "“That's very kind, but I'm afraid I need it.”", ok: true, why: "Thank, then “but I'm afraid”: a polite refusal." },
              { text: "“No. I need it.”", ok: false, why: "It is correct, but a plain “no” is an insult here." },
              { text: "“That's very kind, but I'm afraid I need of it.”", ok: false, why: "“Need” takes the object directly: “need it”." }],
            full: [
              { text: "“It's a tempting offer. As it happens, though, I've got plans for that one.”", ok: true, why: "“As it happens”: by chance. A no in a silk coat." },
              { text: "“It's a tempting offer. As it happens to be, though, I've got plans for that one.”", ok: false, why: "“As it happens”, and nothing else." },
              { text: "“I don't want to.”", ok: false, why: "The lights go red. Correct, and a slap in the face. “It's a tempting offer. As it happens, though…”" }] } },
          { say: ["She laughs behind her fan. “Oh, WELL done. Your shadow, then? You only use it when it's sunny.”", "She laughs behind her fan. “Oh, that was very nicely done. Then what about your shadow? You don't use it at night.”",
          "She laughs behind her fan. “Oh, very prettily done. Then how about your shadow? You can't tell me that you'd use it at night.”"], options: {
            easy: [
              { text: "“I'd love to, but I promised to take it home.”", ok: true, why: "“I'd love to, but…”: the best excuse in English." },
              { text: "“I'd love it, but I promised take it home.”", ok: false, why: "“I'd love TO, but I promised TO take it home.”" },
              { text: "“I love to, but I promised to take it home.”", ok: false, why: "“I'd love to”: it's about this offer, not about your tastes." }],
            mid: [
              { text: "“I'd love to, but I promised to take it home.”", ok: true, why: "“I'd love to, but…” refuses politely with a reason." },
              { text: "“I'd love to, but I promised taking it home.”", ok: false, why: "After “promise” we use “to” + verb." },
              { text: "“I love, but I promised to take it home.”", ok: false, why: "The expression is “I'd love to”." }],
            full: [
              { text: "“I wish I could, but we've been together for so long.”", ok: true, why: "“I wish I could”: I can't, and I'm sorry. (You aren't.)" },
              { text: "“I wish I can, but we've been together for so long.”", ok: false, why: "After “I wish”, the past: “I wish I could”." },
              { text: "“I wish I could, but we're together since so long.”", ok: false, why: "“We've BEEN together FOR so long.”" }] } },
          { say: ["Two of her tails are clapping. “One last little thing. The last word, in every discussion that you ever have. Nobody would argue with you any more. You'd always lose.”", "Some of her tails are clapping. “Then only one last little thing. The last word in every argument that you have. Think how peaceful your life will be. You will simply lose all of them.”",
          "A couple of her tails are applauding. “Then just the one last trifle. The last word. In every argument that you ever have. Think how restful it'd be. You'd simply lose them all.”"], options: {
            easy: [
              { text: "“How generous! But could I possibly just have the presents?”", ok: true, why: "“Could I possibly…?”: very polite. And “just”." },
              { text: "“How generous! But could I possibly just to have the presents?”", ok: false, why: "After “could I”, no “to”." },
              { text: "“How generous! But I could possibly just have the presents?”", ok: false, why: "In a question, “could” goes first: “could I possibly…?”" }],
            mid: [
              { text: "“How generous! But could I just have the presents, please?”", ok: true, why: "Praise the offer first, then ask for what you want." },
              { text: "“How generous! But could I just to have the presents, please?”", ok: false, why: "After “could I” we use the verb without “to”." },
              { text: "“How generous! But I want the presents. Give me them.”", ok: false, why: "An order: too direct for her." }],
            full: [
              { text: "“I couldn't possibly accept. It'd be taking advantage of you.”", ok: true, why: "“I couldn't possibly”: the grandest no in the language. And she loves the reason." },
              { text: "“I couldn't possible accept. It'd be taking advantage of you.”", ok: false, why: "The adverb: “possibLY”." },
              { text: "“I couldn't possibly accept. It'd be taking the advantage from you.”", ok: false, why: "“Take advantage OF” somebody." }] } },
        ],
        end: ["Lady Ninefold shuts her fan with a click. “Three times,” she says. “Nobody has said no to me three times since the last dynasty. And I enjoyed every one.” She pushes the presents over to you with one claw. “There's a third, with a card,” she says. “It got away from us. It's in the Hollow, among the old umbrellas. We don't like to go there. They remember us.”",
          "Lady Ninefold closes her fan. “Three refusals,” she says, “and I don't know which one I liked best. Nobody has been so polite to me for a very long time.” She pushes the two packets to you. “There was a third thing,” she adds, “a little box with a card. It escaped from us. You will find it in Umbrella Hollow, where the old things go. We foxes don't go there. The old things remember too much.”",
          "Lady Ninefold closes her fan with a snap. “Three refusals,” she says, “and I'd be hard put to it to say which I enjoyed the most. It's been a dynasty since anybody took the trouble.” A single claw slides the parcels across to you. “There was a third,” she adds, “with a card. It gave us the slip. You'll find it down in the Hollow, with the old umbrellas. We don't go there ourselves. They've got long memories.”"],
        fail: "One by one the blue lights turn red. “How… direct,” says Lady Ninefold. All nine tails have stopped moving. “I'm sure that you meant to say something else. Do.”" },
      { type: "fight", at: "umbrella_hollow", foes: [scissors], go: "Look for the last offering in Umbrella Hollow", text: "A woman is standing among the umbrellas, with a white mask over her mouth and something shiny in her hand. “Am I beautiful?” she asks. You have heard this story. If you say no, it goes badly. If you say yes, she takes off the mask, and it goes worse. “You're… not bad,” you say. Nobody has ever said that to her. She stops to think, for exactly one second. Then the scissors open.", won: "She walks away between the umbrellas, saying “not bad, not bad” to herself. The last present is under a broken parasol: a small box, very old, tied with bronze wire. On the card there is just one line. You put it in the basket with the rest, and you climb to the Hundred Stones." },
      { type: "read", at: "hundred_stones", title: "Three presents, three stones", prop: "ui_match", go: "Put the offerings on the right stones",
        text: [`Three stones: JUDGE MORITA. TAMA. OLD MRS OKU. You take out the presents and read them again.

A: “Honoured Judge, I remain, with the deepest respect, your grateful servant.”

B: “I hope this finds you well. I have kept your kitchen as you left it, though I still think that the stove was in the wrong place. Regards.”

C: “Oi, fatso! Got you a pear. Nicked it from the same tree. Miss you, you idiot.”

The wind is getting up. Somewhere a door opens and shuts.`,
        `You find the stones of Judge Morita, of Tama and of old Mrs Oku. You look at what you have.

The first letter is easy. “Honoured Judge, I remain, with great respect, your grateful servant.”

The second one says: “I hope that this finds you well. You will be happy to hear that your kitchen is the same as before, although I still think that the stove should be next to the window. With best wishes.”

The third says: “Hey, fatso! I've got you a pear. I stole it from the same tree, and he STILL hasn't repaired the fence. It's no fun without you, you big silly.”

The wind is getting stronger. In the village a door opens and closes.`,
          `You find the stones: Judge Morita, Tama, and old Mrs Oku. You lay out what you've got.

The first is easy. “Honoured Judge, I remain, with the deepest respect, your grateful servant.”

Then: “I trust that this finds you well. You will be glad to hear that the kitchen is just as you left it, although I do still feel that the stove would have been better by the window. With regards.”

And then: “Oi, fatso! Got you a pear. Nicked it off the same tree, and he STILL hasn't mended the fence. It's rubbish without you, you great lump.”

The wind's getting up. Down in the village a door opens, and shuts.`],
        question: "Where does the pear go?",
        choices: [
          { text: "To Tama. Only a friend can be that rude.", ok: true, result: "It is the rudest of the three, and it is the one that makes your eyes sting. The judge gets his respect, and old Mrs Oku gets her regards and the stove. Then you put down the pear. The wind drops at once. From somewhere under the grass there comes a noise that sounds very much like somebody with their mouth full, laughing." },
          { text: "To the mother-in-law. It's an insult.", ok: false, result: "The ground shakes. Quickly, you change it! With a mother-in-law you're polite, and you mention the stove. “You idiot” is only for somebody you love: TAMA. The wind drops at once, and from under the grass comes a noise like somebody laughing with their mouth full." },
          { text: "To the judge. He may like fruit.", ok: false, result: "“FATSO?” says the wind. Quickly, you change it! The judge gets the deepest respect. “You idiot” is only for somebody you love: TAMA. The wind drops at once, and from under the grass comes a noise like somebody laughing with their mouth full." },
        ] },
      { type: "choose", at: "hundred_stones", save: "offering", go: "Decide what to do with the last box", npc: { name: "Lady Ninefold", sprite: "boss_ninefold" },
        text: [`There is one box left. You read the card:

“THANK YOU, AND SORRY IT TOOK US SO LONG.”

No name. The paper is very old. You look at the stones, one after another. All of them have a name except one. It is at the top, it is bigger than the rest, and it is made of bronze, not of stone. Nobody has ever left anything there.

Somebody coughs behind you, very elegantly. Lady Ninefold has followed you up.

“Nobody knows who it's for,” she says. “So nobody would miss it. I do love a mystery. Give it to me, and you will never pay a full price on this mountain again. And I'm not offering twice.”`,
        `Now you only have the little box. You read the card again. “Thank you, and sorry it took us so long.” That is all. The paper is old and brown.

You walk along the stones. All of them have names except the last one. It is at the top, alone and bigger than the others, and when you touch it you find that it isn't stone. It is bronze, a metal. Nobody has ever left anything there.

You hear a polite cough. Lady Ninefold has climbed up too.

“Nobody knows who that box is for,” she says, “so nobody will be hurt. I love a mystery. Give it to me, and you will never pay the full price on this mountain again.” She opens her fan. “I will not ask twice.”`,
          `That leaves the box. You read the card once more. “Thank you, and sorry it took us so long.” That's all there is. The paper's gone brown at the edges.

You go along the rows. They've all got names, every one but the last. It's by itself, up at the top; it's larger than the others, and when you put your hand on it you find that it isn't stone at all, but bronze. There's never been anything left there. You can tell by the moss.

A cough comes from behind you, of extreme refinement. Lady Ninefold has thought it worth the climb.

“Since nobody knows whom it's for,” she says, “I don't see that anybody could be hurt. I've a weakness for a mystery. Let me have that, and you'll never pay full price on this mountain again as long as you live.” The fan opens. “I shan't ask twice.”`],
        question: "Who gets the box?",
        choices: [
          { id: "stone", text: "Put it on the stone without a name.", result: "“How tiresome of you,” says Lady Ninefold, but she says it almost warmly. You put the box down. Nothing happens. You wait a while, and you go down again. That night, for the first time in many nights, the thing on the summit shouts only once. It isn't a roar. It sounds more like a question.", gift: { shards: 6 } },
          { id: "fox", text: "“Since you put it so nicely.” Give it to her.", result: "She puts it in her sleeve, and nine blue flames bow to you, one after another. “A pleasure,” she says, and she means it, which is alarming. From then on every stall at the crossroads knows you. You never find out what was in the box. That night the thing on the summit shouts until dawn.", gift: { items: ["amulet"] } },
        ] },
    ],
    epilogueOn: "offering",
    epilogue: { stone: "The doors in Minazu are quiet. On the hill a judge has his respect, a friend has her pear, and somebody without a name has been thanked.", fox: "The doors in Minazu are quiet. On the hill a judge has his respect, and a friend has her pear. The foxes greet you by your name. You don't remember telling them." },
    reward: { xp: 225, shards: 10, items: ["potion", "aegis"], piece: "kasumine_charm", best: ["scroll"] },
  },

  m14_3: {
    code: "M14-3", bestAt: 6, title: "The Most Courteous Thief", kind: "Mystery", minutes: 15,
    about: "The oldest treasure of the monastery has gone, and there is a very polite note in its place.",
    intro: [`Hunter,

The monks of Kasumine have a treasure: the Founder's Teapot. It is four hundred years old. This morning its shelf was empty.

In its place there was a note. The abbot has read it many times. He says that it is the best-mannered note he has ever seen, and that he wants the thief before sunset.

He already has two suspects. One is Nao, a young novice who was cleaning the room. The other is Orise, a merchant, who has written eleven letters to ask if she could buy the teapot.

If it is Nao, he'll be sent away in the snow. So please be quick, and please be fair.

Read the note. People can hide their faces. It is much harder to hide the way they talk.`,
      `Hunter,

The monastery of Kasumine has one great treasure: the Founder's Teapot, which belonged to the man who started the monastery. It is four hundred years old, and this morning it was not on its shelf.

In its place there was a note. The abbot, who is the head of the monastery, says that he has read it twelve times and has never seen such a polite one. He wants the name of the thief before sunset.

He suspects two people. One is Nao, a young monk who is still learning, and who was cleaning that room. The other is a woman called Orise, who sells things, and who has written eleven times to ask if she can buy the teapot.

If they decide that it was Nao, he will have to leave, and it is snowing. So be quick, but be fair.

Start with the note. It is easy to hide your face, but it is much harder to hide the way that you write.`,
          `Hunter,

There's one real treasure in the monastery at Kasumine, and that's the Founder's Teapot. It's four hundred years old, and as of this morning it isn't there.

There was a note on the shelf in its place. The abbot tells me that he's been over it a dozen times and that he's never come across one so well-mannered. He'd also like the culprit by sunset.

He has a couple of people in mind. There's a novice, Nao, who'd been dusting in there. And there's a merchant by the name of Orise, who's written on eleven separate occasions to ask if it might be for sale.

If it should turn out to be Nao, he'll be put out of doors, and it's snowing. So be quick about it, if you can, but do be fair.

I'd begin with the note. Anyone can wear a mask. It's a good deal harder to disguise one's grammar.`],
    steps: [
      { type: "read", at: "monastery_court", title: "The note", npc: JISEN, go: "Read the note in the Court of the Held Breath",
        text: [`The abbot is eighty years old. He gives you the note with two fingers.

“MY DEAR YOUNG MASTER,
I should be most obliged if you would not trouble yourselves to look for me. I have been very comfortable. The shelf was kept free of dust, except in 1541.
Pray do not blame the boy.
I remain, as ever, warmly yours.”

“You see?” whispers the abbot. “A thief who LAUGHS at us.”

You ask Nao, the novice, to write a line. He writes: “hi, it wasnt me ok?? sorry about the vase”.

“Which vase?” whispers the abbot.`,
        `The abbot, who is eighty, holds the note with two fingers.

“My dear young master, I would be very grateful if you did not take the trouble to look for me. I have been very comfortable. My shelf was cleaned every day, except for a short time in 1541. Please do not blame the boy. I remain, as always, warmly yours.”

“You see?” whispers the abbot. “The thief is laughing at us.”

You ask Nao to write something, anything, and he thinks hard and writes: “hi, it wasnt me ok?? sorry about the vase”.

“What vase?” whispers the abbot.`,
          `The abbot, who's eighty, holds the note out to you between two fingers.

“My dear young master, I should be infinitely obliged to you if you would not trouble yourselves to look for me. I have been most comfortable. The shelf was dusted daily, save for a short period in 1541. Pray let no blame attach to the boy. I remain, as ever, warmly yours.”

“You see how it is,” whispers the abbot. “He's laughing at us.”

You ask the novice to write you something, anything at all, and Nao thinks hard, and bends over the paper. “hi, it wasnt me ok?? sorry about the vase”.

“Which vase?” whispers the abbot.`],
        question: "What does the note tell you about the writer?",
        choices: [
          { text: "It is somebody older than the abbot.", ok: true, result: "He calls an eighty-year-old man “young master”. And he remembers 1541. It isn't Nao, who can't write “wasn't”. It isn't a joke either: it sounds sincere. But then how old IS this person? The monks write down every object that they lend. You go to the Lending House." },
          { text: "It is Nao, who is pretending.", ok: false, result: "Nao can't write “wasn't”! And look: the note calls the abbot “YOUNG master”. The abbot is eighty. And who remembers the dust of 1541? The writer is somebody very, very old. The monks write down every object that they lend. You go to the Lending House." },
          { text: "It is a merchant, because it's polite.", ok: false, result: "Merchants are polite about MONEY, and there isn't any here. But look: the note calls the abbot “YOUNG master”, and he is eighty. And who remembers the dust of 1541? The writer is somebody very, very old. The monks write down every object that they lend. You go to the Lending House." },
        ] },
      { type: "read", at: "lending_house", title: "A hundred years of tea", prop: "ui_read", go: "Check the register at the Lending House",
        text: [`Everything is written down. You read the page of the teapot. It is a long page.

“FOUNDER'S TEAPOT. Used for: the emperor's visit. Used for: 212 weddings. Used for: the winter when we had nothing else. Used for: keeping nails in. Used for: a hat (Brother Kanzo, New Year).
Remarks: works well.”

It goes on like this for a hundred years. At the end of each page there is a space, with the title: “THANKS”.

You go through all the pages. The space is empty on every one.

There is also a pile of letters from Orise. The last one is from yesterday: “Dear Sirs, I would STILL like to buy it.”`,
        `The monks really do write everything down. The teapot has several pages of its own.

“Lent for the visit of the Emperor. Lent for two hundred and twelve weddings. Used every day during the terrible winter, because there was nothing else. Lent for keeping nails. Lent as a hat (Brother Kanzo, New Year). Notes: works well.”

It goes on like that for a hundred years. At the bottom of every page there is a space with the words “Thanks given”. You turn back through all the pages to the beginning. Every space is empty.

Inside the cover there are the letters from Orise. The last one arrived yesterday: “Dear Sirs, as I wrote in my last ten letters, I would still very much like to buy the teapot.”`,
          `They really do write down everything. The teapot has several pages to itself.

“Lent for the visit of the Emperor. Lent for weddings, 212. In daily use throughout the bad winter, there being nothing else. Lent for the keeping of nails. Lent as a hat (Brother Kanzo, New Year). Remarks: serviceable.”

And so on, for a century. The form's a printed one, and at the foot of each page there's a box, headed “Thanks expressed”. You turn back through them all, right to the beginning. There's nothing in any of them.

Clipped inside the cover are the letters from Orise. The most recent came yesterday. “Dear Sirs, further to my last ten, I should still very much like to buy it.”`],
        question: "What do you think now about Orise?",
        choices: [
          { text: "She hasn't got it. Nobody offers to buy what they've already stolen.", ok: true, result: "She wrote again yesterday, after it had gone. So it isn't Nao, and it isn't Orise. You look at all those empty boxes. A hundred years: weddings, nails, a hat. “Works well.” You begin to have a very strange idea. A person who leaves at midnight, in the snow, would stop somewhere for something hot." },
          { text: "She must have it. She wanted it eleven times.", ok: false, result: "Then why did she offer to BUY it yesterday, when it had already gone? No, she hasn't got it. You look at all those empty boxes. A hundred years: weddings, nails, a hat. Nobody ever said thank you. You begin to have a very strange idea. A person who leaves at midnight, in the snow, would stop somewhere for something hot." },
          { text: "She works for the monks.", ok: false, result: "The monks can't stand her. No: she offered to BUY it yesterday, when it had already gone, so she hasn't got it. You look at all those empty boxes. A hundred years, and nobody ever said thank you. You begin to have a very strange idea. A person who leaves at midnight, in the snow, would stop somewhere for something hot." },
        ] },
      { type: "talk", at: "last_teahouse", npc: OFUJI, go: "Speak to Madam Ofuji at the Teahouse",
        scene: "In a teahouse where guests are served according to how politely they ask. The player asks the owner, Madam Ofuji, about a strange customer who came after midnight on the night when the Founder's Teapot disappeared.",
        open: ["“Welcome,” says Madam Ofuji. She has a hot teapot in one hand and a cold one in the other, and she waits to hear how you begin.",
          "“Good evening,” says Madam Ofuji, the owner of the teahouse. She has a hot teapot in her right hand and a very cold one in her left, and she is waiting to hear how you speak.",
          "“Good evening,” says Madam Ofuji. There's a steaming pot in her right hand and a stone-cold one in her left, and she's plainly waiting to hear which it's to be."],
        goals: [
          { id: "tea", text: "Order some tea, politely", rule: "The player has politely ordered tea or something to drink." },
          { id: "night", text: "Ask about customers on that night", rule: "The player has asked about guests on the night in question or somebody strange." },
          { id: "where", text: "Ask where he went", rule: "The player has asked where the strange customer went." },
        ],
        script: [
          { say: ["Both teapots are ready.", "She does not move either of the teapots.",
          "Neither teapot moves."], options: {
            easy: [
              { text: "“Could I have some tea, please?”", ok: true, why: "“Could I have…, please?”: the best way to order." },
              { text: "“I want tea.”", ok: false, why: "Correct, and cold. So is the tea. “Could I have some tea, please?”" },
              { text: "“Could I to have some tea, please?”", ok: false, why: "After “could I”, no “to”." }],
            mid: [
              { text: "“Could I have some tea, please?”", ok: true, why: "“Could I have…?” is a polite way to order." },
              { text: "“Could I to have some tea, please?”", ok: false, why: "After “could I” we use the verb without “to”." },
              { text: "“Give me some tea.”", ok: false, why: "An order without “please”: you will get the cold tea." }],
            full: [
              { text: "“I'd love a cup of tea, if it's not too much trouble.”", ok: true, why: "“If it's not too much trouble”: in a teahouse, at midnight, it's charming." },
              { text: "“I'd love a cup of tea, if it's not too many trouble.”", ok: false, why: "“Trouble” is uncountable: “too much trouble”." },
              { text: "“Give me a tea, if it's not too much trouble.”", ok: false, why: "“Give me” ruins the rest: “I'd love a cup of tea…”" }] } },
          { say: ["The hot one. It is the best tea of your life. “You're looking for somebody,” she says. It isn't a question.", "She pours from her right hand, and it is the best tea that you have ever drunk. “You are looking for somebody, I think,” she says.",
          "It's the right hand, and it's the best tea you've ever had. “You'll be looking for somebody,” she observes, filling it up to exactly the right height."], options: {
            easy: [
              { text: "“Did anybody strange come in three nights ago?”", ok: true, why: "“Anybody strange”: the adjective goes after “anybody”." },
              { text: "“Did any strange body come in three nights ago?”", ok: false, why: "“Anybody strange.” A “strange body” is something for the guards." },
              { text: "“Has anybody strange come in three nights ago?”", ok: false, why: "“Three nights ago” is finished: “Did anybody strange come in…?”" }],
            mid: [
              { text: "“Did anybody strange come in three nights ago?”", ok: true, why: "A simple past question with “did” + verb." },
              { text: "“Did anybody strange came in three nights ago?”", ok: false, why: "After “did” we use the basic verb." },
              { text: "“Has anybody strange come in three nights ago?”", ok: false, why: "With “three nights ago” we use the past simple." }],
            full: [
              { text: "“You haven't had anyone in lately who struck you as a little out of the ordinary?”", ok: true, why: "“Strike somebody as”: seem to them. “Out of the ordinary”: unusual." },
              { text: "“You haven't had anyone in lately who hit you as a little out of the ordinary?”", ok: false, why: "He “struck” you as odd. If he “hit” you, it's a different story." },
              { text: "“You haven't had anyone in lately who struck to you as a little out of ordinary?”", ok: false, why: "“Struck you as”, without “to”, and “out of THE ordinary”." }] } },
          { say: ["“Yes. Short. Very round. His skin was shiny. I offered him tea. He said, ‘You are too kind, dear lady, but I am already full.’ And steam came out of his nose.”", "“There was one gentleman. He was short, very round and a little shiny. I offered him tea, of course. ‘You are too kind, dear lady,’ he said, ‘but I am already full.’ And steam was coming out of his nose.”",
          "“There was one gentleman. Short, extremely round, with a sort of a shine on him. I offered him tea, naturally. ‘You're too kind, dear lady,’ he said, ‘but I find that I'm already full.’ And there was steam coming out of his nose.”"], options: {
            easy: [
              { text: "“Do you know where he went?”", ok: true, why: "Inside another question, normal order: “where he went”." },
              { text: "“Do you know where went he?”", ok: false, why: "Normal order: “where he went”." },
              { text: "“Do you know where he has gone three nights ago?”", ok: false, why: "“Three nights ago” takes the past: “where he went”." }],
            mid: [
              { text: "“Do you know where he went?”", ok: true, why: "In an indirect question: “where he went”." },
              { text: "“Do you know where did he go?”", ok: false, why: "After “do you know” we don't use “did”." },
              { text: "“Do you know where he did go went?”", ok: false, why: "The order is “where he went”." }],
            full: [
              { text: "“I don't suppose he mentioned where he was off to?”", ok: true, why: "“Be off to”: be on your way to a place." },
              { text: "“I don't suppose he mentioned where was he off to?”", ok: false, why: "Indirect question: “where he was off to”." },
              { text: "“I don't suppose he mentioned to where he was off?”", ok: false, why: "“Where he was off TO”: the preposition stays at the end." }] } },
        ],
        end: ["“To Umbrella Hollow,” says Madam Ofuji, “where the old things go.” She turns her cup a little. “He thanked me four times. In thirty years, nobody has thanked me four times. I noticed his arm, too. He only had one, and it was bent. Like this.” She puts her hand on her hip. You both look at it. It looks exactly like a handle.",
          "“To Umbrella Hollow,” says Madam Ofuji, “where old things go.” She turns her cup a little. “He thanked me four times. I have worked here for thirty years, and nobody has ever thanked me four times in one evening. Oh, and he had only one arm, poor man, and he held it like this.” She puts a hand on her hip to show you. There is a silence. It looks exactly like the handle of a teapot.",
          "“Umbrella Hollow,” says Madam Ofuji, “where old things go.” She gives her cup a quarter turn. “He thanked me four times. I've been here for thirty years, and I don't believe I've been thanked four times in the course of one evening. Oh, and he'd only the one arm, poor man, and he held it so.” She puts a hand on her hip to show you, and there's a silence. It looks exactly like a handle."],
        fail: "The left hand comes forward. The tea is as cold as a stone. “I beg your pardon?” says Madam Ofuji. She will give you another cup, but you'll have to deserve it." },
      { type: "fight", at: "petal_stairs", foes: [ronin], go: "Go back past the Petal Stairs", text: "A man in a grey kimono is standing in the middle of the stairs. The abbot has offered a prize for the thief, and he has decided that it's you. “I have beaten thirty masters,” he says. “I have never met one who was good enough to beat me. It has been a very lonely life.” He takes out his sword, and he looks at you with something like hope.", won: "He sits down on the steps, and he is crying, and he looks ten years younger. “THANK you,” he says. Then he gets up, bows, and goes down the stairs, whistling. In the snow next to him you see some marks. They are round, like the bottom of a pot. They go towards the Hollow." },
      { type: "choose", at: "umbrella_hollow", save: "teapot", go: "Find the thief in Umbrella Hollow", npc: TEAPOT,
        text: [`He is sitting under two old umbrellas, with his little feet in the snow. He is made of iron. He has a lid, a handle and a small moustache of steam.

“Ah,” says the Founder's Teapot. “I did so hope that you wouldn't go to any trouble.”

Nobody stole him. He woke up nine nights ago, when the silence broke, and he thought about it for six days, and then he left.

“I am not angry,” he says. “I was GLAD to be used. The nails were a little hard. But in four hundred years, you know, one does start to listen for it. Two small words.” The steam shakes. “There is somebody up there who has waited even longer than I have,” he adds. “And HE is angry.”

It is almost sunset. The abbot is waiting for a name.`,
        `He is sitting in the snow under two old umbrellas. He is made of black iron. He has a lid, a handle and a little moustache of steam.

“Ah,” says the Founder's Teapot. “I did so hope that nobody would have any trouble because of me.”

Nobody stole him. He woke up nine nights ago, when the silence was broken, he thought about it for six days, and then he left.

“Please don't think that I was angry,” he says. “It was a pleasure to be useful, although I did not enjoy the nails. But in four hundred years you start to wait for it, you know. It is only two words.” His steam shakes. “There is somebody at the top of the mountain who has been waiting longer than I have,” he says. “And I am sorry to say that he IS angry.”

The sun has almost gone down. The abbot wants a name.`,
          `He's sitting beneath a pair of old umbrellas with his small feet in the snow. He's cast iron. He's got a lid, a handle, and a little moustache of steam.

“Ah,” says the Founder's Teapot. “And I had so hoped that nobody would be put to any trouble.”

He hadn't been stolen at all. He'd woken up nine nights ago, when the silence broke; he'd given the matter six days' thought; and he'd gone.

“I shouldn't like you to think I was angry,” he says. “It was a pleasure to be of use. I'll admit that the nails were a trial. But over four hundred years, you know, one does find oneself listening for it. It's only two words.” The steam wavers. “There's somebody up there who's been listening for longer than I have,” he says. “And he, I'm sorry to say, IS angry.”

The sun's nearly down. The abbot will be wanting a name.`],
        question: "What do you do?",
        choices: [
          { id: "return", text: "“Come back, and they will thank you. I'll see to it.”", result: "You carry him back under your coat, and he keeps you warm. The abbot looks at the teapot, and at the hundred empty boxes. Then he kneels, on the cold floor, with his eighty-year-old knees. “Thank you,” he says. He says it aloud. It is the first loud word in that court for a hundred years. The teapot boils over. “Oh, not at ALL,” he says. “Not at all.”", gift: { shards: 7 } },
          { id: "retire", text: "“Stay here. I'll say that it was me.”", result: "“I couldn't POSSIBLY allow it,” says the teapot, but his lid is trembling. You tell the abbot that you broke it. It is a long evening. You are asked, with great courtesy, to leave and not to come back before spring. Nao walks to the gate with you, and he doesn't say anything, but he bows. In the Hollow that night there is a light, and tea for eleven umbrellas and a clock.", gift: { items: ["potion", "scroll"] } },
        ] },
    ],
    epilogueOn: "teapot",
    epilogue: { return: "The Founder's Teapot is on his shelf. There is a new rule in the monastery: whoever uses a thing says thank you to it. The nails have been given a box.", retire: "Officially you broke the oldest teapot in the country. In Umbrella Hollow somebody very round is pouring tea and telling stories about the emperor." },
    reward: { xp: 245, shards: 11, items: ["scroll", "amulet"], piece: "kasumine_ring", best: ["potion"] },
  },

  m14_4: {
    code: "M14-4", bestAt: 6, title: "The Silence and the Summit", kind: "The voice on the mountain", minutes: 16, after: ["m14_1", "m14_2", "m14_3"],
    about: "Something shouts on the summit every night, and the mountain is starting to fall. Find out who it is, and what they want.",
    intro: [`Hunter,

It has been going on for nine nights. When it gets dark, something on the summit of Kasumine begins to shout. Rocks fall. Old things wake up. In Minazu people are packing their bags.

Five hundred years ago, they say, the monks made a pact with the mountain. The mountain asked for silence, and the monks have been silent ever since. Now somebody has broken it, and the mountain is angry.

It's a good story. But one thing worries me: nobody has ever seen the pact. The monks only say that it exists, and then they change the subject, without speaking.

Talk to the people who have heard the voice. Then go and find the pact. And when you know who is up there, think about how you're going to speak to them. It may be the most important sentence of the whole journey.`,
      `Hunter,

For nine nights now, when it gets dark, something on the top of the mountain has started to roar, and it doesn't stop until morning. Stones are falling. Old pots and plates are waking up. In the village people are starting to pack their things.

The story says that there is a promise. Long ago the mountain asked for silence, the monks promised it, and they have never broken their promise. Now somebody has broken it, and the mountain is furious.

It is a good story. The problem is that I can't find anybody who has read this promise. The monks say that it exists, and then they change the subject.

So listen to the people who have heard the voice from very close, and then look for the promise. And when you know who is up there, think carefully about how you will speak to him. I think that everything may depend on it.`,
          `Hunter,

This is the ninth night of it. As soon as it's dark, something up on Kasumine starts to roar, and doesn't leave off until morning. There are rockfalls. Old crockery's waking up. In Minazu they've begun to pack.

The way it's always told, there's a pact. Centuries ago the mountain demanded silence, the monks took a vow, and they've kept it ever since. Now somebody's broken it, and the mountain's in a rage.

As stories go I've nothing against it. It's just that I can't find anybody who's read this pact. The monks assure you that there is one, and then, so far as one can without speaking, they change the subject.

So see what you can learn from the people who've heard the voice at close quarters, and after that go and find that pact. And once you know who it is up there, do give some thought to how you'll address them. I've a feeling that everything may hang on it.`],
    steps: [
      { type: "read", at: "last_teahouse", flag: "ears", title: "What the guests heard", npc: { name: "Madam Ofuji, teahouse keeper", sprite: "npc_ofuji" }, go: "Ask the guests at the Last Polite Teahouse",
        text: [`Five guests were on the high path on the first night. They speak VERY loudly, because they still can't hear well.

“IT WAS LIKE A WHEEL ON A BRIDGE!” shouts a cart driver.
“LIKE A BIG POT THAT FALLS!” shouts a cook.
“LIKE A WEDDING!” shouts a bride. “DONNNNG!”

“And why are you still alive?” you ask politely.

“I OPENED MY MOUTH, TO SCREAM!” says the cook. “I PUT MY HANDS ON MY EARS!” says the bride. “I BENT MY KNEES, TO PRAY!” says the driver.

A sixth guest did none of these things. They show you his hat.`,
        `Five of the guests were on the high path on the first night. They are still a bit deaf, so they speak very loudly.

“IT SOUNDED LIKE A WHEEL ON AN IRON BRIDGE!” shouts a man with a cart. “NO, IT SOUNDED LIKE A BIG POT FALLING DOWN THE STAIRS!” shouts a cook. “IT MADE ME THINK OF MY WEDDING!” shouts a third one. “DONNNNG!”

You ask very politely how they survived.

“MY MOUTH WAS OPEN, BECAUSE I WAS SCREAMING!” “MY HANDS WERE OVER MY EARS!” “I WAS BENDING MY KNEES!”

There was a sixth person, who did none of the three. They show you his hat.`,
          `Five of the guests had been up on the high path, that first night. They're still rather deaf, and they've no idea how loudly they're talking.

“IT WAS LIKE A CARTWHEEL GOING OVER AN IRON BRIDGE!” bawls a carter. “NO, IT WASN'T, IT WAS A STOCKPOT, COMING DOWN A FLIGHT OF STAIRS!” bawls a cook. “IT PUT ME IN MIND OF MY WEDDING!” bawls a third. “DONNNNG!”

You ask, in your very best manner, how it is that they came through it.

“I'D GOT MY MOUTH OPEN, TO SCREAM!” “I'D CLAPPED MY HANDS TO MY EARS!” “I WAS GOING DOWN ON MY KNEES!”

There'd been a sixth, it turns out, who hadn't done any of the three. They pass you his hat.`],
        question: "What do you do when you hear it from close by?",
        choices: [
          { text: "Open my mouth, cover my ears and bend my knees.", ok: true, result: "All three at the same time. You look like a surprised frog, but a living one. And think: a wheel, a pot, a wedding. Each of them has described the same thing. It's metal, it's round, and it rings. It isn't a beast that shouts. It is a BELL. The abbot must know something about a bell." },
          { text: "Close my mouth and stand very straight.", ok: false, result: "That's what the owner of the hat did. Mouth OPEN, ears covered, knees bent! You try it, but you've drunk four cups of tea, and you can't remember the order. You can come back and ask again. A wheel, a pot, a wedding… It's a BELL! The abbot must know something about a bell." },
          { text: "Shout back.", ok: false, result: "The owner of the hat was a singer. Mouth OPEN, but without the song, ears covered, knees bent! You mix it all up, and you spill the tea. You can come back and ask again. A wheel, a pot, a wedding… It's a BELL! The abbot must know something about a bell." },
        ] },
      { type: "read", at: "monastery_court", title: "What the abbot doesn't say", npc: JISEN, go: "Ask Abbot Jisen for permission to go up",
        text: [`You bow. You ask, in the most formal way that you know, for permission to go up to the summit.

“It would perhaps be unwise,” whispers the abbot.

You ask if there was ever a bell up there.

A long silence. “There may have been,” he whispers. “Mistakes were made.”

You ask by whom.

“It is getting late,” whispers the abbot. He looks at a door behind him, a small one, with a new lock. “One has slept badly, for some years,” he says. Then he gives you the key to the high gate. His hand is shaking.`,
        `You bow and ask, as formally as you can, for permission to go up to the top of the mountain.

“That would perhaps not be very wise,” whispers the abbot.

You ask if, by any chance, there was ever a bell up there.

He is silent for so long that a leaf has time to fall. “It is possible that there was,” he whispers. “It must be said that mistakes were made.”

You ask who made them.

“How late it is!” whispers the abbot. He looks at a little door behind him, which has a very new lock. “I have not slept well,” he says, “for sixty years.” Then he puts the key of the high gate into your hand. His own hand is shaking.`,
          `You bow, and in the most formal terms at your command you request leave to go up to the summit.

“That might not be altogether wise,” whispers the abbot.

You wonder aloud if there was ever, by any chance, a bell.

The pause is so long that a leaf comes down in it. “It is possible that there was,” he whispers. “It has to be admitted that mistakes were made.”

You wonder by whom.

“How late it has grown,” whispers the abbot. His eyes go to a little door behind him, which has got a very new lock on it. “One hasn't slept well,” he says, “these sixty years.” And he puts the key of the high gate into your hand. His own isn't quite steady.`],
        question: "“Mistakes were made.” What has he just told you?",
        choices: [
          { text: "That the monks did something, and that he is ashamed of it.", ok: true, result: "“Mistakes were made” is what people say when they don't want to say “WE made mistakes”. So there was a bell, and the monks did something to it. The mountain never asked for anything. You take the key. In the way there is only the Empty Range, and something with wings." },
          { text: "That somebody else made mistakes.", ok: false, result: "He WANTS you to think that! “Mistakes were made”: by whom? When people leave out the name, it's usually their own. So there was a bell, and the monks did something to it. You take the key. In the way there is only the Empty Range, and something with wings." },
          { text: "Nothing. He is tired.", ok: false, result: "He's tired because he can't sleep, and he can't sleep because of what he did not say. “Mistakes were made”: by whom? When people leave out the name, it's usually their own. You take the key. In the way there is only the Empty Range, and something with wings." },
        ] },
      { type: "fight", at: "empty_range", foes: [tengu], go: "Get past the Empty Range", text: "He is standing on the middle target, on one leg. He has a crow's head, a warrior's armour and a very low opinion of you. “The path is closed to anybody who can't say why they are going,” he says. You explain that you want to hear what the voice has to say. He puts his head on one side. “To LISTEN?” he says. “In five hundred years they've only ever sent people to shut him up.” He takes out his sword all the same. He has a reputation.", won: "He puts away his sword, and he bows, and a feather falls. “HIM,” he said, and not “it”. You notice that only now. “Read the oldest stone,” says the tengu, “before you open your mouth up there.”" },
      { type: "read", at: "hundred_stones", flag: "name", title: "The pact", prop: "mural", go: "Read the oldest of the Hundred Stones",
        text: [`Under the moss there are letters. It isn't a pact of silence. It is a contract of work.

“TO THE HONOURED WATCHMAN OGON:
We, the first monks, ask you humbly to ring the bell when the snow is going to fall. We will always address you by your title. We will never forget to thank you.”

Below, another hand has written, three hundred years later:

“The bell disturbs our sleep. We have taken out its tongue. We shall say that the mountain asked for silence.
He didn't say anything. He only looked at us.
We ought to have asked him.”`,
        `There are words under the moss, and they say nothing about silence. It is a work contract.

“To the Honoured Watchman, Ogon. We, the first brothers of this house, humbly ask you to ring the great bell when the snow is going to fall. We promise always to speak to you with your title, and never to forget to thank you.”

A watchman is somebody who watches for danger. Under these words somebody has added more, much later, in small quick letters.

“The bell disturbs our sleep. Today we have taken out its tongue. We will say that the mountain asked for silence. He did not complain. He only looked at us. We could at least have asked him.”`,
          `There's lettering under the moss, and it's got nothing to do with silence. As far as you can make out it's a contract of employment.

“To the Honoured Watchman, Ogon. We, the first brothers of this house, humbly beg that you will ring the great bell whenever the snow is about to fall. We undertake to address you always by your title, and never to forget to thank you.”

Beneath it there's an addition, in a cramped, hurried hand, which must be three hundred years younger.

“The bell disturbs our rest. Today we had the tongue taken out of it. It is to be given out that the mountain asked for silence. He made no complaint. He only looked at us. We might at least have asked him.”`],
        question: "How will you speak to him?",
        choices: [
          { text: "“Honoured Watchman”, as they promised.", ok: true, result: "You say it under your breath. It isn't flattery: it is his job. Nobody has called him that for three hundred years, and it was in the contract. The petals are going up past your face, and now you know what they are doing. They're the only visitors that he gets. You go up after them." },
          { text: "“Hey, you up there!”", ok: false, result: "It worked with the raftman! But there's a time for everything, and this is a very large person who has been offended for three hundred years. His title is there on the stone, and by now it's too dark to read it again. You can come back. The petals are going up past your face. You go up after them." },
          { text: "“O Mighty Mountain!”", ok: false, result: "It was never the mountain! It is a PERSON, with a name and a title, and they are there on the stone, and by now it's too dark to read them again. You can come back. The petals are going up past your face. You go up after them." },
        ] },
      { type: "choose", at: "unspoken_summit", go: "Look over the edge of the Unspoken Summit", title: "The one who rang the bell", prop: "shrine",
        text: [`There is a wooden frame, as tall as a tower. In it the monks have hung a small new bell, for decoration.

Behind it somebody is sitting in the snow. He is green, the green of old bronze, and he has horns, and between them there grows a little branch of cherry blossom. All the petals come from there.

On his back he is carrying a bell. The real one. It is cracked, and it is empty.

He isn't shouting yet: the sun is still on the snow. He is only sitting there with his hands on his knees, and he is looking down at the lights of the village. He looks at every one of them. It looks as if he were counting.

Then the sun goes down, and he breathes in.`,
        `The wooden frame is as tall as a tower, and in it the monks have hung a small new bell, only for decoration. You could wear it as a hat.

Somebody is sitting behind it in the snow. He is green, like old bronze. He has horns, and between them there is a small branch of a cherry tree, full of flowers. That is where all the petals come from.

He is carrying a bell on his back. This is the real one. It has a crack, and there is nothing inside it.

He is not roaring yet, because there is still a little sun on the snow. His hands are on his knees, and he is looking down at the lights of the village. His lips are moving. After a moment you understand that he is counting them.

Then the sun disappears, and he takes a deep breath.`,
          `The frame's as tall as a tower, and in it the monks have hung a nice new bell, purely for show. You could wear it as a hat.

There's somebody behind it, sitting in the snow. He's the green of old bronze. He's got horns, and in between them a small branch of cherry is growing, in full flower. That's where all the petals have been coming from.

He's got a bell strapped to his back. It's the real one. There's a crack down the side of it, and there's nothing inside.

He isn't roaring, not yet; there's still a bit of sun on the snow. He's got his hands on his knees, and he's looking down at the lights of Minazu as they come on. His lips are moving. It takes you a moment to see that he's counting them.

And then the sun goes in, and he takes a breath.`],
        question: "You have found the voice. What now?",
        choices: [
          { text: "Go down quickly, with your hands over your ears.", result: "It reaches you on the third step. Mouth open, knees bent! It goes over you like a great wave. When you can hear again, you notice something. At the end, after the roar, his voice goes up a little. As it does when you're waiting for an answer. Get ready, and come back when you feel strong enough." },
          { text: "Bow to his back, and go down.", result: "You don't think that he has seen you. But that night, in Minazu, they say, the first roar came a whole minute late. Get ready, and come back when you feel strong enough." },
        ] },
    ],
    reward: { xp: 325, shards: 17, items: ["potion", "aegis"], piece: "kasumine_mantle", best: ["amulet"] },
  },

  // Solo toca cuando la última misión ha dejado algo pendiente en la cumbre.
  m14_5: {
    code: "M14-X", hunt: true, title: "That Will Be All", kind: "Boss hunt", minutes: 15, after: ["m14_4"], bestAt: 9,
    about: "Go back to the Unspoken Summit, before the mountain falls down.",
    intro: [`Hunter,

You know who shouts on the summit of Kasumine, and you know why. The monks know that you know. They have started to whisper even more quietly.

There is nothing to find out this time. Go from the Petal Stairs to the summit, and go in when you are ready.

If something was missing the last time, you can still look for it on the way. When you arrive, you will see a list of what helps you and what you don't have.

Take potions. Good luck. And thank you: I don't say it often enough.`,
      `Hunter,

You know who is at the top of the mountain, and why he is shouting. The monks know that you know, and they are whispering even more quietly than before.

There is nothing else to discover. Walk from the Petal Stairs to the summit, the top of the mountain, and go in when you feel ready.

If there was something that you didn't manage to do last time, you can still do it on the way. When you arrive, you will see a list of the things that will help you and the things that you don't have.

Take some potions with you. Good luck. And thank you. I don't think that I say it often enough.`,
          `Hunter,

You know who it is on the summit of Kasumine, and what it is that he's shouting about. The monks are aware that you know. They've taken to whispering in a lower whisper.

There's nothing left to find out. Make your way from the Petal Stairs to the summit, and go in when you feel ready.

If there was anything you had to do without last time, it's still out there and worth a detour. When you arrive you'll see a list of what you have on your side and what you're missing.

Take potions. Good luck. And thank you. It strikes me that I don't say so nearly often enough.`],
    steps: [{ type: "lair", at: "unspoken_summit", go: "Go up to the Unspoken Summit and face the voice" }],
    reward: { xp: 290, shards: 16, items: ["potion", "amulet"] },
  },
};

// Sucesos de los puntos de la montaña. Acertar da el premio; fallar cuesta algo de vida.
export const KASUMINE_EVENTS = [
  { title: "The narrow bridge", npc: "npc_sayo", prize: { shards: 3 },
    text: ["You meet an old lady in the middle of a very narrow bridge. One of you has to go back. She smiles. “After you,” she says. She doesn't move.",
      "In the middle of a very narrow bridge you meet an old lady. One of you must go back. “After you,” she says with a sweet smile, and she doesn't move at all.",
          "You meet an old lady halfway across a bridge that's one plank wide. One of you will have to go back. “After you,” she says, with a sweet smile, and she doesn't budge an inch."],
    question: "What do you say?",
    choices: [{ text: "“No, no, I insist. After you.” And go back.", ok: true, result: "“How well brought up,” she says as she goes past. She puts three shards in your hand, like a grandmother, and pinches your cheek, also like a grandmother." },
      { text: "“Thanks!” And walk on.", ok: false, result: "She is eighty-seven. She has been crossing this bridge since she was six, and she knows exactly where to stand." },
      { text: "“Move, please.”", ok: false, result: "“Please” doesn't help “move” very much. The plank turns over. She is still standing on it." }] },
  { title: "A walking umbrella", prop: "ui_mistakes", prize: { items: ["potion"] },
    text: ["An old umbrella jumps up to you on its one leg. It has one eye, and it is wet. It has started to rain, and you have no umbrella. It looks at you. It looks at the rain.",
      "An old umbrella jumps towards you on its one leg and looks at you with its one eye. It is starting to rain, and you haven't got an umbrella. It looks at you, and then it looks at the sky.",
          "An old umbrella hops up to you on its single leg and regards you with its single eye. It's just coming on to rain, and you haven't brought one. It looks at you. It looks, rather meaningly, at the sky."],
    question: "What do you say?",
    choices: [{ text: "“I'd be so grateful if you'd walk with me.”", ok: true, result: "It opens with a sound like a sigh. You walk together as far as the trees, and neither of you gets wet. When it leaves, there is a potion hanging on your arm, where the handle was." },
      { text: "“Open!”", ok: false, result: "It opens. In your face." },
      { text: "“No thanks, I don't need an old umbrella.”", ok: false, result: "“OLD,” says the umbrella. It hits you with a dignity that you don't often see in an umbrella." }] },
  { title: "The formal frog", prop: "well", prize: { items: ["scroll"] },
    text: ["A frog is sitting on a scroll in the middle of the path. You would like the scroll. The frog has a very small hat on.",
      "A frog with a very small hat is sitting on a scroll, a roll of paper, in the middle of the path. You would like to have the scroll.",
          "There's a scroll lying in the path, and there's a frog sitting on it. You'd rather like the scroll. The frog, you notice, is wearing a very small hat."],
    question: "How do you ask?",
    choices: [{ text: "“Would you mind moving a little to the left?”", ok: true, result: "“Not at all,” says the frog. It moves over, and it lifts its hat. You do the same. You both feel that things used to be like this more often." },
      { text: "“Would you mind to move a little?”", ok: false, result: "“MovING,” says the frog. It jumps, and it lands on your nose, with its feet first." },
      { text: "“Shoo!”", ok: false, result: "The frog calls its brothers. They all have hats." }] },
  { title: "The queue", npc: "npc_itsue", prize: { shards: 3 },
    text: ["Four people are waiting at a fountain. You are very thirsty. The last of them turns round and looks at you, and then he looks at the end of the queue.",
      "Four people are waiting at a fountain, and you are very thirsty. The last one looks at you, and then looks at the end of the line.",
          "There are four people waiting at a fountain, and you're parched. The last one turns, gives you a look, and then transfers it, thoughtfully, to the end of the queue."],
    question: "What do you do?",
    choices: [{ text: "“Excuse me, are you the last?” And wait.", ok: true, result: "He nods, deeply content. While you wait, the first lady finds three shards in the fountain and hands them back along the queue, person by person, to the one who asked." },
      { text: "“I'm in a hurry, sorry!” And drink.", ok: false, result: "Nobody says a word. Four buckets, one after another. The water is from the snow." },
      { text: "“Is this a queue?”", ok: false, result: "“No,” says the last man, “we just like standing in order.” You will hear that sentence at night for years. It hurts more than the bucket." }] },
];
