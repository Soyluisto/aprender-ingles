// Zona 15: The Glasswild of Ommery (sin DOM). El formato está explicado en world-data.js.
// Un texto puede ser una frase o dos versiones: [fácil (A1-B1), completa (B2-C2)]. Las opciones escritas de las charlas también: { easy, full }.

const LASKY = {
  name: "Dobbin Lasky, warden", sprite: "npc_lasky",
  persona: "The last warden of the garden. Sleepy, kind, very proud of his keys. Nobody is allowed to touch the keys or be given information. But he has been alone every night for seven years, nobody ever asks him how he is, and he loves being asked how things are done. He can't read, and he is ashamed of it. He says that the vault door is kept shut by water, which is sent from the pump house and pushes an iron bar, and that at ten the guard on the door is changed, and that this takes four minutes. He answers exactly what he is asked.",
};
const RUSK = {
  name: "Clemency Rusk, nurse", sprite: "npc_rusk",
  persona: "The night nurse of the Fever House. Tired, sharp, brave. She is given written orders every evening: the patients must be washed, fed with green tonic, put in pots, watered and labelled. The orders are never signed. For months she has secretly thrown away the tonic and given the patients sugar water instead. That's why they are still alive. She will only say so if the player asks what is being done and doesn't accuse her. If she is accused, she says nothing. She will turn the wheel that lets the water in if the player has the cure. She answers exactly what she is asked.",
};
const BLUNT = {
  name: "Osric Blunt, bookkeeper", sprite: "npc_blunt",
  persona: "The bookkeeper of the garden. Fat, elegant, frightened. For seven years he has sold the medicines and kept the money in jam jars. His orders are notes left under his door, in the handwriting of Isolde Averill, the Mistress of the garden. He suspects that she doesn't write them, but he never asked. One night he saw something enormous tear pages out of the diary, crying. He hides behind the passive: “mistakes were made”. If the player asks “By whom?”, he sweats and tells the truth. He answers exactly what he is asked.",
};
const NETTIE = { name: "Nettie Dunmore, retired", sprite: "npc_nettie" };
const AMOS = { name: "Amos Odell", sprite: "npc_amos" };
const ENOCH = { name: "Old Enoch Pickett", sprite: "npc_enoch" };

// ---------------------------------------------------------------- semijefes y boss
export const DIBBLE = { name: "Sir Dibble the Pruner", sprite: "boss_dibble", trait: "armoured" };
export const HAWKMOTH = { name: "The Widow Hawkmoth", sprite: "boss_hawkmoth", trait: "fierce" };
const COPY = {
  name: "The Fair Copy", sprite: "boss_copy", hp: 550, atk: 35,
  phases: [{ at: 1, shell: 0.55 }, { at: 0.67, flood: 0.08, text: "“The patient is now being potted,” it says kindly. White roots come up through the floor and close round your legs. They are drinking something, and it's you.", dry: "“The patient is now being potted,” it says kindly. White roots come up through the floor and read the label round your neck. It has a name on it. They go away again, rather embarrassed." }, { at: 0.34 }],
  floodText: "The roots go on drinking", stunText: "“Step five,” you read aloud from Blunt's book, before it can move. It stops. It has never been corrected by anybody else's notes before.",
  rage: { at: 0.34, topics: [], text: "Its writing begins to shake. “This was done with care,” it says. “All of it was done with care!” A dozen arms are lifted at the same time, and there is a knife in every one that hasn't got a pen." },
  finishers: ["It was written by…", "is being + past participle", "should have been + past participle"],
  mood: { feverwort: { plant: { hp: 0.9 }, ward: { atk: 0.9 } } },
};

const FOES = {
  blossom: ["Maneater Blossom", "maneater_blossom", "leech"], gardener: ["Mad Gardener", "mad_gardener", "fierce"], homunculus: ["Homunculus", "homunculus"], moth: ["Death's-Head Moth", "deathshead_moth"],
  spider: ["Greenhouse Spider", "greenhouse_spider", "fierce"], mandrake: ["Screaming Mandrake", "screaming_mandrake"], thorn: ["Thorn Hunter", "thorn_hunter", "fierce"], corpse: ["Overgrown Corpse", "overgrown_corpse", "leech"],
  ooze: ["Volatile Ooze", "volatile_ooze"], stitched: ["Stitched Abomination", "stitched_abomination", "tough"],
};
const { blossom, gardener, homunculus, moth, spider, mandrake, thorn, corpse, ooze, stitched } = FOES;

export const OMMERY = {
  name: "The Glasswild of Ommery", dungeon: "library", level: 23, map: "img/world-ommery.png", theme: "wild", start: "turnstile_gate",
  intro: "A garden of glass houses, where alchemists once made medicines for the whole county. The gardeners left seven years ago, and still the plants are watered, the lamps are lit and the orders are signed for. Every label tells you what was done. Not one of them says who did it.",
  points: {
    turnstile_gate: { name: "The Counting Gate", icon: "ui_home", x: 52, y: 89, text: "An iron gate with a small gatehouse. Visitors are counted when they go in, and they are counted when they come out. The two numbers haven't been the same for seven years." },
    allotments: { name: "Ommery Allotments", icon: "ui_match", x: 15.8, y: 77, daily: true, foes: [mandrake], text: "The people of the village grow their cabbages here. The cabbages are watched all night, by the people, and some nights it's the other way round.",
      later: [["feverwort", "plant", "There is a new green row between the cabbages, and somebody has put a small fence round it, and a chair, and somebody with a stick is sitting on the chair."]] },
    labelled_beds: { name: "The Labelled Beds", icon: "ui_read", x: 85, y: 77, daily: true, foes: [blossom, gardener], text: "Every plant has a white label, and its whole life is written on it. Some of the plants look as if they'd prefer you not to read it." },
    compost_pits: { name: "The Compost Pits", icon: "ui_mistakes", x: 14.8, y: 50, daily: true, foes: [mandrake, stitched], text: "Everything that isn't wanted is thrown in here. It is warm, it smokes, and from time to time it turns over." },
    drying_house: { name: "The Drying House", icon: "door", x: 50.3, y: 54, daily: true, foes: [spider, corpse], text: "Herbs are hung up here until they are dry. It smells of summer and old books." },
    moth_lawn: { name: "The Moth Lawn", icon: "lantern", x: 65.6, y: 61.5, daily: true, foes: [moth, spider], text: "White flowers that open only at night, round a green glass dome. The moths here are as big as shields. Something bigger is fed by them." },
    fever_house: { name: "The Fever House", icon: "potion", x: 83, y: 50.5, daily: true, foes: [corpse, moth], text: "A glass house that has been turned into a hospital. The patients are kept in beds. In flower beds.",
      later: [["feverwort", "ward", "A glass house that has been turned into a hospital. One bed is empty, and somebody has written on the label: “WENT HOME. WALKED.”"], ["enoch", "stay", "A glass house that has been turned into a hospital. By the door there is an old man with daisies in his beard, and he is talking to a begonia. “She says good morning,” he tells you."]] },
    wardens_lodge: { name: "The Wardens' Lodge", icon: "ui_home", x: 16.1, y: 34, daily: true, foes: [gardener], text: "A stone house with forty hooks on the wall, for forty keys. There used to be twelve wardens. One of them still snores here." },
    still_room: { name: "The Still Room", icon: "gate_forge", x: 62, y: 32.5, daily: true, foes: [homunculus, ooze], text: "Copper pots, glass pipes and a very good smell. Medicines are made here, and somebody else is paid for them." },
    pump_house: { name: "The Pump House", icon: "well", x: 89.8, y: 31.5, daily: true, foes: [ooze], text: "All the water in the garden is sent out from here. There are thirty wheels on the pipes, and only two of them are labelled. One says “NO.”" },
    seed_vault: { name: "The Seed Vault", icon: "trap", over: "gold", x: 89.8, y: 13, daily: true, foes: [homunculus, blossom], text: "A round steel door in the side of a hill. Behind it there are nine thousand drawers, and in every drawer something is asleep." },
    grafting_hall: { name: "The Grafting Hall", icon: "trap", over: "shrine", x: 47.5, y: 18.5, lair: true, text: "The largest glasshouse of all. The lamps inside are lit, and the glass is wet, and somebody is moving about, and humming.",
      later: [["last", "name", "The largest glasshouse of all. The doors are open, and birds have got in. Somebody has cleaned the windows."], ["last", "number", "The largest glasshouse of all. It has been locked, and the key has been thrown into the compost. Something green is already growing over the door."]] },
    gravel_fork: { name: "The Gravel Walk", x: 48.2, y: 69, fork: true, text: "A sign says that visitors are kindly asked not to feed the plants. Somebody has added, underneath: “ON PURPOSE.”" },
  },
  // Caminos: [de, a, puntos pequeños entre medias, trazado en píxeles del mapa de 384x512].
  roads: [
    ["turnstile_gate", "gravel_fork", 0], ["gravel_fork", "allotments", 1, [[126, 384]]], ["gravel_fork", "labelled_beds", 1, [[252, 390]]], ["gravel_fork", "drying_house", 0], ["gravel_fork", "moth_lawn", 0], ["allotments", "compost_pits", 1, [[128, 322]]],
    ["compost_pits", "drying_house", 1, [[126, 262]]], ["compost_pits", "wardens_lodge", 0], ["labelled_beds", "fever_house", 1, [[330, 324]]], ["moth_lawn", "fever_house", 0], ["fever_house", "pump_house", 1, [[360, 212]]], ["drying_house", "still_room", 1, [[232, 214]]],
    ["wardens_lodge", "still_room", 1, [[150, 208]]], ["still_room", "pump_house", 1, [[290, 176]]], ["pump_house", "seed_vault", 0], ["still_room", "grafting_hall", 0], ["wardens_lodge", "grafting_hall", 1, [[122, 128]]],
  ],
  quests: ["m15_1", "m15_2", "m15_3", "m15_4", "m15_5"],
  elites: [
    { ...DIBBLE, at: "seed_vault", text: "A knight in rusty armour is standing in front of the drawers. Ivy has grown through one of his elbows. “This hedge was entrusted to me,” he says. There isn't a hedge. There was one, and it was pruned, and pruned again, and now it is gone. Slowly, he turns his shears towards the nearest thing that sticks out. You stick out. You can bow and step back. Or you can be a hedge that fights." },
    { ...HAWKMOTH, at: "moth_lawn", text: "All the moths leave the flowers at once. A woman in a black mourning dress is standing on the glass dome. Then she opens the dress, and it isn't a dress. Two red eyes are looking at you, and two larger ones are looking at you from her wings. “My husband was attracted by a lamp,” she says. “Whose lamp was it?” You can put out your light and walk away in the dark. Or you can keep it lit." },
  ],
  lair: { at: "grafting_hall", after: "m15_4", foe: COPY, power: 1.4, go: "Keep your appointment at the Grafting Hall",
    pending: "Every week somebody is still being selected by",
    text: "The door is held open for you by a hand. The hand doesn't belong to anybody. Inside it's as warm as breath, and there is a long table with knives, and a chair for visitors, with a cushion. Something very tall turns round, in a white coat which has been mended many times. It has a dozen arms. They don't match.",
    warning: "This fight is much harder than anything else in Ommery, and almost nobody wins the first time. If you fall, you wake up in Vell.",
    prep: {
      whom: { effect: "shell", at: "compost_pits", yes: "You know which label is missing. When it hides behind “it was done”, you only have to ask: “By whom?”", no: "It hides behind its own sentences, and blows don't reach it: everything “was done”, and nobody did it. In the compost there are labels that explain why.", again: "Look at the old labels again", text: "The labels are still there, among the potato skins. You put them in order once more, from one to ninety.", won: "One, two, three… thirty-nine, forty-one. There. By whom? By THAT one.", lost: "You count forty twice. Something in the compost is laughing at you, and it's probably a turnip." },
      label: { effect: "flood", at: "labelled_beds", yes: "You are wearing a label with your own name on it. Its roots only drink what has a number.", no: "It will try to plant you. In the Labelled Beds there is a place prepared for somebody, with a blank label.", again: "Go back to the blank label", text: "The blank label is still there, waiting. The roots under it move a little when you come closer. You take out your pen.", won: "You write your name on it in large letters and hang it round your neck. The bed under your feet closes, like a mouth that has changed its mind.", lost: "The pen has no ink. By the time you've found some, the roots have had one of your boots." },
      accounts: { effect: "stun", when: ["accounts", "quiet"], yes: "You have Blunt's books, with every order of the last seven years. You know what is always done next. When it gets angry you'll read out the next step before it can take it, and it will lose a blow.", no: "Blunt's books were taken away with Blunt. They might have told you what is always done next." },
      feverwort: { when: ["feverwort", "plant"], yes: "The feverwort has come up in the allotments. The neighbours have made a tea with it and poured it round the glasshouse. The thing inside has caught a cold, and it is weaker.", no: "The feverwort was given to a patient, and the patient is up and about. She has sewn you a coat lined with the leaves: every blow hurts less." },
    },
    end: { save: "last", npc: { name: "The Fair Copy", sprite: "boss_copy" },
      text: [`It sits down among the broken pots, and one by one its hands let go of the knives.

“The specimen was grown in a jar,” it says. It is still reading its own history. “It was cut on Mondays. It was measured on Tuesdays. At the end of every page, the Mistress wrote: ‘Treated with care.’

“Then the Mistress went away. The door was left open. The specimen wasn't told anything.” It looks at its hands. “It was the only one of its kind. So it learned her writing. And it treated everybody with care.”

It touches the label round its neck. NO. 40.

“They were going to be like me,” it says. It has stopped using the passive. “I wanted there to be two.”

Outside, in the Fever House, people are waking up and asking for their trousers. You have a pen in your hand. On the other side of the label there is nothing. It's blank.`,
      `It sits down among the broken flowerpots, and one by one its hands let go of the knives.

“The specimen was grown in a jar,” it says, as if it were reading its own label. “It was cut on Mondays and measured on Tuesdays. At the end of every page, the Mistress of the garden wrote: ‘Treated with care.’

“Then the Mistress went away. The door was left open, and nothing was explained to the specimen.” It looks at its hands. “It was the only one of its kind. So it learned to copy her writing, and it went on with her work. Everybody was treated with care.”

It touches the label round its neck, which says “No. 40”.

“They were going to be like me,” it says, and you notice that it has said “me” for the first time. “I only wanted there to be two of us.”

In the Fever House the patients are waking up. You have a pen in your hand, and when you turn the label over, you see that the back of it is blank.`,
          `It sits down among the broken flowerpots, and one after another its hands let go of what they're holding.

“The specimen was raised in a jar,” it says. It's still reading aloud, from somewhere behind its eyes. “It was cut on Mondays, and on Tuesdays it was measured. ‘Treated with care,’ it says at the foot of every page. It's her hand. It took a great many attempts to get the T right.

“Then the Mistress was no longer seen. The door had been left open. Nothing was explained to the specimen.” It considers its various hands. “There had only ever been the one of it. So it went on with the work. Everyone was treated with care.”

It takes hold of the label at its neck. No. 40.

“They'd have been like me,” it says, and you notice that it's stopped using the passive. “I only wanted there to be two.”

Over in the Fever House people have started waking up and demanding their trousers. You've got a pen in your hand. The back of the label, when you turn it over, is blank.`],
      question: "What do you do?",
      choices: [
        { id: "name", text: "Write a name on the back of the label.", result: "You think for a long time, and then you write: “FAIR”. It reads it. It reads it again, moving its lips. The big body goes brown and quiet, like a tree in November, and falls gently to pieces, and in the middle of it there is a small green shoot with two leaves. You plant it in the allotments. By the end of the month it is as tall as a child, it sells cough mixture, and it asks everybody how they are, and waits for the answer. All its bills are signed.", gift: { shards: 12, items: ["amulet"] } },
        { id: "number", text: "Leave the number as it is, and close the door.", result: "“Thank you for your visit,” it says. It means it. You close the door behind you. In the morning the leaves behind the glass are yellow, and by evening they are brown, and somebody nails a board across the entrance. The patients go home. In the village they're very happy, and they talk about it for years, always in the same way: “It was dealt with.” Nobody ever asks by whom.", gift: { shards: 20 } },
      ] },
  },
};

export const OMMERY_QUESTS = {
  m15_1: {
    code: "M15-1", bestAt: 5, title: "One Seed, Politely Stolen", kind: "A robbery", minutes: 15,
    about: "A retired thief wants to take the last good seed out of the vault. She has a plan, a timetable and four minutes.",
    intro: [`Hunter,

There is fever in the village of Ommery. There is only one plant that cures it: feverwort. The last seed of it is kept in the Seed Vault, in the old garden.

The people of the village have asked for it, politely, eleven times. Each time they've been told that a signature is needed. Nobody can tell them whose.

So they've had another idea. Nettie Dunmore lives in the allotments. She grows the worst carrots in the county. Before that she was the best thief in it.

She has a plan. She is seventy-four and her knees aren't what they were, so she needs somebody younger.

I can't tell you to steal. I can tell you that Nettie makes very good tea, and that you should listen carefully. In a plan like this, the order is everything.`,
      `Hunter,

There is a fever in the village of Ommery, and only one plant can cure it: feverwort. The last seed in the world is kept in the Seed Vault, in an old garden that belonged to a group of alchemists.

The villagers have asked for the seed eleven times, very politely. Each time they have been told that somebody has to sign a paper first, but nobody can tell them who.

So they have thought of another way. An old lady called Nettie Dunmore grows vegetables next to the garden. Before that, she was the best thief in the county, and she has a plan to steal the seed. However, she is seventy-four and she can't run any more, so she needs somebody younger.

I can't tell you to steal anything. I can only tell you that Nettie makes excellent tea, and that you should listen to her carefully. In a plan like this one, everything has to be done in the right order.`,
          `Hunter,

They've got fever in Ommery, and there's just the one plant that's any good for it, which is feverwort. The last seed in existence is kept in the Seed Vault, up in the old garden.

The village has applied for it on eleven occasions, very civilly. Each time they've been informed that a signature is required. They haven't been informed whose.

So a different approach has been suggested. There's a Nettie Dunmore on the allotments, who grows what are generally held to be the worst carrots in the county. Before she was given the allotment she was the best thief in it.

She's got it all worked out. She's also seventy-four, with a pair of knees that can be heard from the road, and what she needs is somebody younger.

I couldn't possibly tell you to steal anything. I'll simply mention that Nettie's tea is excellent, and that I'd listen closely. With a plan like this one, it's the order that matters.`],
    steps: [
      { type: "read", at: "allotments", title: "The plan", npc: NETTIE, go: "Have tea with Nettie at the allotments",
        text: [`Nettie pours the tea and moves the carrots off the table. Under them there is a plan.

“The vault door is held shut by water,” she says. “If the water is cut, the door can be opened. But a bell is rung ten minutes later.

“At ten o'clock the guard is changed. For four minutes the door isn't watched by ANYBODY.

“And the walk from the pumps to the vault takes eight minutes, with young legs.”

She puts a small wooden tool in your hand. “For the drawer,” she says. “It's never been caught.”`,
        `Nettie pours you some tea and moves the carrots off the table. Underneath them there is a plan of the garden.

“The door of the vault is kept shut by water,” she says. “It comes through a pipe and pushes a heavy iron bar. If the water is cut off at the Pump House, the door can be opened. But ten minutes later, a bell is rung.

“There is also a guard. At ten o'clock he is replaced by another one, and for four minutes nobody watches the door.

“And remember that it takes eight minutes to walk from the pumps to the vault.”

She gives you a small wooden tool. “This is for opening the drawer,” she says. “It has been used in some very good houses, and it has never been caught.”`,
          `Nettie fills your cup and sweeps the carrots to one side. There's a plan underneath.

“It's water that keeps that door shut,” she says. “Comes down a pipe and leans on an iron bar. Cut the water, and it can be opened by a child. Only, ten minutes after it's been cut, a bell gets rung.

“Now, at ten sharp the guard's changed, and it's done very badly. There's four minutes when that door isn't being watched by a living soul.

“And from the pumps to the vault you want to allow eight minutes. That's on your legs. On mine you'd need a packed lunch.”

She presses a small, smooth wooden tool into your palm. “That's for the drawer,” she says. “It's been seen in some very good houses. It's never been caught in one.”`],
        question: "When should the water be cut?",
        choices: [
          { text: "At eight minutes to ten.", ok: true, result: "Eight minutes to walk, and you arrive at ten, when nobody is watching. The bell is rung two minutes after that, and by then you're inside, and out again. Nettie looks at you as other people look at a sunset. “If only I'd been given you thirty years ago,” she says. “Now, the guard's list is kept in the lodge. Check the time. Times get changed.”" },
          { text: "At ten o'clock exactly.", ok: false, result: "Then you arrive at EIGHT MINUTES PAST, and the new guard says good evening. Nettie closes her eyes. “Eight minutes to walk,” she says. “So it's cut at eight minutes TO ten.” She draws it for you with a carrot. “The guard's list is kept in the lodge,” she says. “Check the time. Times get changed.”" },
          { text: "At half past nine, to be safe.", ok: false, result: "The bell is rung ten minutes later! You'd be caught in the middle of the lawn. Nettie closes her eyes. “Eight minutes to walk,” she says. “So it's cut at eight minutes TO ten.” She draws it for you with a carrot. “The guard's list is kept in the lodge,” she says. “Check the time. Times get changed.”" },
        ] },
      { type: "talk", at: "wardens_lodge", npc: LASKY, go: "Speak to the warden at the Wardens' Lodge",
        scene: "At night in the lodge of the last warden, Dobbin Lasky. Nobody is allowed to touch the keys. The player wants to find out how the vault is locked and when the guard is changed, without making him suspicious. He is lonely and loves being asked how things are done.",
        open: ["A man is sleeping with his boots on a table, under forty hooks. One eye opens. “Visitors aren't allowed,” he says. Then, hopefully: “Are you a visitor?”",
          "A man is sleeping with his boots on the table, under a wall with forty hooks for keys. He opens one eye. “Visitors aren't allowed,” he says. Then he adds, with some hope: “Are you a visitor?”",
          "There's a man asleep with his boots on the table, beneath a wall of hooks. One eye comes open. “Visitors aren't permitted,” he says. And then, with a certain wistfulness, “I don't suppose you're a visitor?”"],
        goals: [
          { id: "kind", text: "Ask him how he is, or be friendly", rule: "The player has been friendly or asked how he is." },
          { id: "how", text: "Ask how the vault is locked", rule: "The player has asked how the vault or door is locked, or what the keys are for." },
          { id: "when", text: "Ask when the guard is changed", rule: "The player has asked when or how the guard is changed." },
        ],
        script: [
          { say: ["He sits up. There is a cup in front of him, and it's cold. There is only one cup.", "He sits up and takes his boots off the table. There is one cup of cold tea in front of him. It looks as if nobody had sat down with him for a long time. “I'm Dobbin Lasky, the warden,” he says. “I look after the keys.”",
          "He takes his boots off the table. There's one cup on it, long since cold, and no sign that there's ever been a second."], options: {
            easy: [
              { text: "“Are you left here alone every night?”", ok: true, why: "Passive question: “are you left”. And nobody has asked him that for seven years." },
              { text: "“Are you leave here alone every night?”", ok: false, why: "Passive: “are” + participle. Leave, left, LEFT: “Are you left here…?”" },
              { text: "“Do you left here alone every night?”", ok: false, why: "The passive takes “be”: “ARE you left here alone?”" }],
            mid: [
              { text: "“Have you been left here alone?”", ok: true, why: "Present perfect passive: “have been” + participle." },
              { text: "“Have you been leaved here alone?”", ok: false, why: "The participle of “leave” is “left”." },
              { text: "“Have you being left here alone?”", ok: false, why: "After “have”, “been”: “Have you been left…?”" }],
            full: [
              { text: "“You can't have been left to run all this on your own, surely?”", ok: true, why: "“Can't have been left”: a deduction about the past, in the passive. He melts." },
              { text: "“You can't have left to run all this on your own, surely?”", ok: false, why: "Passive: “you can't have BEEN left”. Otherwise it was he who left." },
              { text: "“You mustn't have been left to run all this on your own, surely?”", ok: false, why: "For “it isn't possible that”, use “can't have been”." }] } },
          { say: ["“Seven years!” he says. “There were twelve of us. Would you like some tea? It isn't allowed.” He makes it.", "“For seven years!” he says. “There used to be twelve wardens, and now there is only me. Would you like some tea? It isn't allowed, but nobody will know.”",
          "“Seven years,” he says. “Twelve of us, there used to be. I could offer you tea. It's strictly forbidden.” The kettle's already on."], options: {
            easy: [
              { text: "“How is the vault locked at night?”", ok: true, why: "“How is… locked?”: the passive for asking how things work." },
              { text: "“How the vault is locked at night?”", ok: false, why: "In a question, “is” goes before the subject: “How IS the vault locked?”" },
              { text: "“How does the vault lock you?”", ok: false, why: "That's a nightmare. “How IS the vault LOCKED?”" }],
            mid: [
              { text: "“How is the door of the vault kept shut?”", ok: true, why: "Present passive: “is” + participle. The question starts with “How is…”" },
              { text: "“How does the door of the vault kept shut?”", ok: false, why: "The passive needs “be”: “How is the door kept shut?”" },
              { text: "“How is the door of the vault keep shut?”", ok: false, why: "In the passive, the participle: “kept”." }],
            full: [
              { text: "“I've always wondered how a door like that is kept shut.”", ok: true, why: "“How a door like that is kept shut”: indirect question, passive, and very innocent." },
              { text: "“I've always wondered how is a door like that kept shut.”", ok: false, why: "Indirect question, normal order: “how a door like that IS kept shut”." },
              { text: "“I've always wondered how a door like that keeps to be shut.”", ok: false, why: "“Is kept shut”: “keep” + adjective, in the passive." }] } },
          { say: ["“Water!” he says proudly. “It's sent from the pump house, and it pushes an iron bar. And there's a guard on the door, as well.”", "“With water!” he says proudly. “It is sent from the Pump House, and it pushes a big iron bar against the door. And there is always a guard outside, too.”",
          "“Water!” says Lasky, glowing. “It's piped all the way from the pump house, and it leans on a great iron bar. And there's a guard put on the door, on top of that.”"], options: {
            easy: [
              { text: "“And what time is the guard changed?”", ok: true, why: "“Is changed”: we don't care who changes it. We care about WHEN." },
              { text: "“And what time does the guard change his mind?”", ok: false, why: "He'd need to be paid more. “What time IS the guard CHANGED?”" },
              { text: "“And what time is the guard change?”", ok: false, why: "The participle: “changED”. (Or, with a noun: “the changing of the guard”.)" }],
            mid: [
              { text: "“Is the guard ever replaced during the night?”", ok: true, why: "Present passive in a question: “is” + subject + participle." },
              { text: "“Does the guard ever replaced during the night?”", ok: false, why: "The passive needs “be”: “Is the guard ever replaced?”" },
              { text: "“Is the guard ever replace during the night?”", ok: false, why: "In the passive, the participle: “replaced”." }],
            full: [
              { text: "“He must be relieved at some point, poor man.”", ok: true, why: "“Be relieved”: have your place taken by the next guard. And also: be glad. A lovely double meaning." },
              { text: "“He must be relief at some point, poor man.”", ok: false, why: "“Relief” is the noun. The participle is “relieved”." },
              { text: "“He must relieve himself at some point, poor man.”", ok: false, why: "That's… also true, but it means something else. “He must BE RELIEVED.”" }] } },
        ],
        end: ["“At ten,” says Lasky. “It takes four minutes, because they shake hands.” He gives you a biscuit. “It's been lovely,” he says. At the door he stops you, and lowers his voice. “I'm told what to do by letters,” he says. “They're very polite. I can't read them. I've never told anybody. I just keep doing what was done before.” He looks at the empty hooks. “Come again,” he says. “It isn't allowed.”",
          "“Yes, at ten o'clock,” says Lasky. “It takes four minutes, because they always shake hands.” He gives you a biscuit. “It has been lovely to talk to somebody,” he says. When you are at the door, he lowers his voice. “I am sent letters with orders, but I was never taught to read. I haven't told anybody. I just go on doing what was done before.” He looks at the empty hooks. “Please come again,” he says. “It isn't allowed.”",
          "“Ten o'clock,” says Lasky, “and four minutes it takes, because they will shake hands.” You're given a biscuit for the road. “Well, that was very nice,” he says. He catches your sleeve at the door. “I get letters,” he says, very low. “Orders, like. Beautifully polite, so I'm told. Only I was never taught to read. I just go on doing whatever was being done before.” He looks up at all those hooks. “Do come again,” he says. “It's not permitted.”"],
        fail: "“Visitors aren't allowed,” says Lasky sadly, and closes his eye. He's waiting to see if you'll say something nice. He'd really like it if you did." },
      { type: "fight", at: "pump_house", foes: [ooze], go: "Cut the water at the Pump House", text: "It is eight minutes to ten. There are thirty wheels on the pipes. Two are labelled. One says “NO.” The other says “NOT THAT ONE EITHER.” You choose a third, and it turns easily, and the water stops running in the pipes. Then the drain opens by itself, and something blue is poured out of it. It has been kept down there with everything else that was spilled by the alchemists. It is bright, it hisses, and it's between you and the door.", won: "It runs back down the drain, taking the end of your scarf with it. You've lost two minutes. You run. The vault door is standing open, and round the corner two men are shaking hands." },
      { type: "read", at: "seed_vault", title: "Two seeds", prop: "ui_read", go: "Find the right drawer in the Seed Vault",
        text: [`Nine thousand drawers. The wooden tool finds the right one, almost by itself.

But inside there are TWO seeds. They look exactly the same. Each has a label.

LABEL ONE: “Was picked in October. Was boiled for an hour. Was polished with a soft cloth.”

LABEL TWO: “Was picked in October. Was dried slowly over oak smoke. Has been kept cool.”

One is a little shinier than the other. In two minutes a bell is going to be rung.`,
        `There are nine thousand drawers, but Nettie's little tool finds the right one almost by itself.

There should be one seed inside. Instead, there are two, and they look exactly the same. Each of them has a label.

The first label says: “It was picked in October. It was boiled for an hour, and then it was polished with a soft cloth.”

The second one says: “It was picked in October. It was dried slowly over smoke, and since then it has been kept cool.”

The first seed is a little shinier than the second. In two minutes the bell will be rung, so you have to choose.`,
          `There are nine thousand drawers, and Nettie's little tool goes to the right one almost of its own accord.

There ought to be one seed in it. There are two, and you couldn't tell them apart if you had all night. You've got two minutes. There's a label on each.

“Gathered in October,” says the first. “Boiled for one hour. Polished with a soft cloth.”

“Gathered in October,” says the second. “Dried slowly over oak smoke. Has since been kept cool.”

If anything the first is the handsomer of the two. Down at the pump house a bell is about to be rung.`],
        question: "Which seed will grow?",
        choices: [
          { text: "The second. It was dried, and never boiled.", ok: true, result: "A seed that has been boiled for an hour isn't a seed any more. It's soup. You take the smoky one. As you come out, the bell is rung. Far away in the allotments an old lady starts to laugh. “The BOILED one!” she says later, wiping her eyes. “That was mine! I left it there twenty years ago, so that nobody would notice. I'd forgotten which was which!”" },
          { text: "The first. It's shinier.", ok: false, result: "It was BOILED! For an HOUR! It has been polished so that nobody would notice. That isn't a seed, it's soup. At the last moment you change them, and the bell is rung. Far away in the allotments an old lady starts to laugh. “The boiled one!” she says later. “That was MINE! I left it there twenty years ago, and I'd forgotten which was which!”" },
          { text: "Either. They were both picked in October.", ok: false, result: "One was picked, and then it was BOILED. Read to the end! At the last moment you take the other one, and the bell is rung. Far away in the allotments an old lady starts to laugh. “The boiled one!” she says later. “That was MINE! I left it there twenty years ago, and I'd forgotten which was which!”" },
        ] },
      { type: "choose", at: "allotments", save: "feverwort", go: "Take the seed back to Nettie", npc: NETTIE,
        text: [`Nettie holds the seed in her palm. It is as small as a full stop.

“If it's planted,” she says, “there will be a row of it by the end of the summer. There will be medicine for everybody. But not before the summer.”

A young man has come to the gate. His wife is in the Fever House, and tonight she is worse. If the seed is ground up and boiled with honey, there is enough in it for one person. Tonight.

Nettie doesn't look at the young man. “I've waited twenty years for this seed,” she says. “I know what I'd do. But I'm a thief, dear. I've never been asked to decide who gets things.”`,
        `Nettie holds the seed in her hand. It is so small that you can hardly see it.

“If we plant it,” she says, “there will be a whole row of feverwort by the end of the summer, with enough medicine for the whole village. But we would have to wait until then.”

A young man is standing at the gate with his hat in his hands. His wife was taken to the Fever House last week, and tonight she is much worse. If the seed were boiled with honey, there would be enough medicine to save one person, but it would have to be done tonight.

Nettie doesn't look at the young man. “I have waited twenty years for this seed,” she says. “I know what I would do. But I'm only a thief, dear. I have never had to decide who should get things.”`,
          `Nettie has the seed in the palm of her hand. It's about the size of a full stop.

“Get it in the ground,” she says, “and there'll be a row of it by the end of summer. There'd be enough for the whole village, and seed left over. By the end of summer.”

There's a young man at the gate, turning his hat round and round. His wife was taken into the Fever House last week, and tonight she's a good deal worse. If the seed were ground up and boiled in honey, there'd be enough in it for one. It'd have to be tonight.

Nettie takes care not to look at the young man. “I've waited twenty years for that,” she says. “I know what I'd do. But then I'm a thief, dear. We're never asked who things ought to go to.”`],
        question: "What is done with the seed?",
        choices: [
          { id: "plant", text: "It is planted.", result: "The young man nods, puts on his hat and goes back up the hill to sit with her. Nettie makes a hole with one finger, and she covers it, and she doesn't leave it that night or the next. On the ninth day there is something green there, the size of an eyelash. The wife is still holding on. The whole village has been taking turns to sit with her. After that you're never charged the full price in Ommery.", gift: { shards: 6 } },
          { id: "ward", text: "It is given to the young man's wife.", result: "It's ground up, and it's boiled, and it's carried up the hill in Nettie's best cup. Before the sun is up, the fever has gone. Nettie washes the cup, and she puts it back on the shelf, and she doesn't say anything. “It's what a nice person would've done,” she says at last. She sounds as if she is naming an illness. She doesn't invite you to tea again.", gift: { items: ["potion", "amulet"] } },
        ] },
    ],
    epilogueOn: "feverwort",
    epilogue: { plant: "A row of feverwort is being watched by a whole village. It was stolen, officially, by nobody. “It was found,” says Nettie, watering it. “It was just found.”", ward: "In Ommery there is a young woman who is up and about again and who has been told that she was cured by a cup of tea. Nettie Dunmore's carrots are, if possible, worse." },
    reward: { xp: 215, shards: 9, items: ["potion", "scroll"], piece: "ommery_dibber", best: ["aegis"] },
  },

  m15_2: {
    code: "M15-2", bestAt: 6, title: "Visiting Hours Are Cancelled", kind: "Rescue", minutes: 15,
    about: "A man has been trying to visit his sister for a month. He is always told that she's being watered.",
    intro: [`Hunter,

When people in Ommery fall ill, they are taken to the Fever House, a hospital in the old garden. It used to be a good one.

A month ago Amos Odell's sister Dora was taken there with a cough. Every day since then Amos has gone to the gate and asked to see her. Every day he has been given a note. “Miss Odell is being washed.” “Miss Odell is being fed.” That was all right. Then: “Miss Odell is being potted.” And yesterday: “Miss Odell is being WATERED.”

Amos has asked me, very quietly, if that's normal.

Go in with him. Find out exactly what is being done to the patients, step by step. If you know how something was done, sometimes it can be undone.`,
      `Hunter,

When people in Ommery fall ill, they are taken to the Fever House, a hospital in the old garden. It used to be a very good one.

A month ago, a woman called Dora Odell was taken there with a cough. Since then, her brother Amos has gone to the gate every day and asked to see her, but he is never allowed in. Instead, he is given a note. At first the notes said that Miss Odell was being washed, or that she was being fed. That seemed normal. Then he was told that she was being put in a pot. And yesterday the note said that she was being watered, like a plant.

Amos asked me if I thought that was normal.

Meet him at the gate and go in with him. Find out exactly what is being done to the patients, and in what order. If you know how something was done, sometimes you can undo it.`,
          `Hunter,

Anybody who's taken ill in Ommery gets sent up to the Fever House, which is in the old garden, and which used to be a very decent hospital.

Amos Odell's sister Dora went in a month ago with a cough. He's been to the gate every day since to ask if she can be visited, and every day he's been handed a note. Miss Odell was being washed. Miss Odell was being fed. He didn't think much of it. Then he was informed that Miss Odell was being potted. And as of yesterday, Miss Odell is being watered.

He wanted to know whether I thought that was usual.

Go in there with him. What I'd like you to find out is precisely what's being done to those people, and in what order. A thing that's been done one step at a time can now and then be undone the same way.`],
    steps: [
      { type: "read", at: "turnstile_gate", title: "The visitors' rules", npc: AMOS, go: "Meet Amos Odell at the Turnstile Gate",
        text: [`Amos is holding a bunch of flowers. He has been told to leave them outside, because they make the others jealous.

On the wall of the gatehouse there are some rules:

“VISITORS ARE NOT ADMITTED.
STAFF ARE ADMITTED AT ANY TIME.
PLANTS ARE ALWAYS WELCOME.
Anybody found inside without a label WILL BE GIVEN ONE.”

There is nobody in the gatehouse. There is only a small window, and behind it something with leaves, which is listening. It asks: “Visitor, staff or plant?”`,
        `Amos is holding some flowers for his sister. He has been told to leave them outside, because they make the plants jealous.

There are some rules on the wall of the gatehouse:

“Visitors are not allowed in. Workers are allowed in at any time. Plants are always welcome. Anybody who is found inside without a label will be given one.”

You can't see anybody in the gatehouse. There is only a small window, and behind it there is something with leaves, which is listening to you.

“Are you a visitor, a worker or a plant?” it asks.`,
          `Amos has got a bunch of flowers with him. He's been asked to leave them outside, on the grounds that they upset the others.

There's a board on the gatehouse. “Visitors are not admitted,” it says. “Staff are admitted at all hours. Plants are always welcome. Any person found on the premises without a label will be issued with one.”

You can't see anybody in there. There's just a little window with something leafy behind it, and it's plainly listening.

“Visitor,” it rustles, “staff, or plant?”`],
        question: "What do you say?",
        choices: [
          { text: "“Staff. We were sent for this morning.”", ok: true, result: "“Sent for by whom?” it asks. “It wasn't signed,” you say. There is a pause. “No,” says the thing with leaves, with a little sigh. “They never are.” The gate opens. Amos keeps the flowers under his coat. “How did you know what to say?” he whispers. You read the board: everything here is done, and nobody ever does it." },
          { text: "“Visitors. We've come to see Dora.”", ok: false, result: "“Visitors are NOT admitted.” The window is closed. It's on the board! You wait five minutes, you put on your hat the other way round, and you come back: “Staff. We were sent for.” The gate opens. Amos keeps the flowers under his coat." },
          { text: "“Plants.”", ok: false, result: "“Lovely!” says the thing with leaves, and a bucket of water is emptied over you. When you've dried a bit you come back: “Staff. We were sent for.” The gate opens. Amos keeps the flowers under his coat. They're the only ones who enjoyed it." },
        ] },
      { type: "read", at: "labelled_beds", title: "A life on a label", prop: "ui_read", go: "Read the labels in the Labelled Beds",
        text: [`Some of these flowers are not flowers. One is wearing glasses. You read its label:

“MR HOLROYD, BAKER. Admitted with a sore throat.
MONDAY: was WASHED.
TUESDAY: was FED with green tonic.
WEDNESDAY: was POTTED.
THURSDAY: is being WATERED.
FRIDAY: will be LABELLED, and moved outside.”

All the labels say the same. Five steps, always in the same order. When the last one is done, they bring them here.

“Dora is on Thursday,” says Amos.`,
        `Some of the things that are growing here are not plants. One of them, next to the wall, is wearing glasses. You bend down and read its label:

“Mr Holroyd, baker. He was brought here with a sore throat. On Monday he was washed. On Tuesday he was fed with green tonic. On Wednesday he was put in a pot. On Thursday he was watered. On Friday he was given a label and planted outside.”

It is the same on all the labels. There are five steps, always in the same order, and after the last one the patient is planted here, between the flowers.

Amos counts on his fingers. “Then Dora is on Thursday,” he says.`,
          `Not everything that's growing here is a plant. There's one over by the wall that's got spectacles on. You bend down to the label.

“Mr Holroyd, baker. Admitted with a sore throat. Monday, washed. Tuesday, fed (green tonic). Wednesday, potted. Thursday, watered. Friday, labelled, and transferred to the open ground.”

It's the same on every label along the row. There are five steps, and they're always taken in the same order, and once the last of them has been taken the patient's brought out here and put in between the begonias.

Amos is counting on his fingers. “Dora will have got to Thursday,” he says.`],
        question: "How could all this be undone?",
        choices: [
          { text: "In the opposite order: the last step has to be undone first.", ok: true, result: "It's like boots: they're put on after the socks, and they're taken off before them. No label, no water, out of the pot. And then the tonic, which has to be turned round as well. Mr Holroyd's glasses are looking at you. You take off his label. A leaf turns pink. “Sssstill Room,” he says, with great effort." },
          { text: "In the same order, but quicker.", ok: false, result: "Then you'd only do it to them TWICE. No: it's like boots, the last thing that was put on is the first that's taken off! Label, water, pot, tonic. Mr Holroyd's glasses are looking at you. You take off his label. A leaf turns pink. “Sssstill Room,” he says, with great effort." },
          { text: "By washing them again.", ok: false, result: "That was the FIRST thing, and it did no harm to anybody. Start at the end: label, water, pot, tonic. The last thing that was done is the first to be undone! You take off Mr Holroyd's label. A leaf turns pink. “Sssstill Room,” he says, with great effort." },
        ] },
      { type: "read", at: "still_room", title: "The recipe on the wall", prop: "lantern", go: "Make a cure in the Still Room",
        text: [`The recipe for the green tonic is painted on the wall:

“1. The leaves are picked.
2. They are boiled until the water is green.
3. Salt is added.
4. The mixture is left in the dark for a night.
Note: Whoever drinks it will slowly become calm, then green, then a plant.”

Below, somebody has written in very small letters:

“If it is left in the LIGHT instead, and sugar is added instead of salt, it does the opposite. I tried it on a daisy. It was my aunt.”

There is a pot of green water on the fire. There is a cupboard, and there is a window.`,
        `The recipe for the green tonic has been painted on the wall in beautiful handwriting:

“First the leaves are picked, and then they are boiled until the water turns green. After that, salt is added, and the mixture is left in the dark for a whole night. Anybody who drinks it will become calm, then green, and finally a plant.”

Under the recipe somebody has written something else, in letters so small that you can hardly read them:

“If you leave it in the light instead, and add sugar instead of salt, it does exactly the opposite. I tried it on a daisy. It was my aunt.”

There is a pot of green water on the fire. There is also a cupboard, and a window with the sun coming in.`,
          `The recipe for green tonic's been painted up on the wall, in a beautiful hand.

“The leaves having been picked, they are boiled until the water turns green. Salt is then added, and the mixture left overnight in complete darkness. The patient is rendered first calm, then green, and finally botanical.”

Underneath there's something else. It's so small that you have to put your nose to the wall.

“If you leave it in the light, and put sugar in where it says salt, it works backwards. I tried it on a daisy. It turned out to be my aunt.”

There's a pan of green water simmering on the fire. There's a cupboard. There's also a window, with a good deal of sun coming in at it.`],
        question: "What has to be done with the green water?",
        choices: [
          { text: "Sugar is added, and it's left in the sun.", ok: true, result: "It goes yellow, then gold, and then it smells of lemons. You try a drop on the plant by the door. “Oh, thank HEAVENS,” says the plant, and it asks you what year it is. Amos fills four bottles. Now it has to be sent to every bed at the same time. All the water in the garden comes from one place." },
          { text: "Salt is added, and it's left in the cupboard.", ok: false, result: "That's the recipe for a PLANT! You read the small letters just in time: SUGAR, and the LIGHT. It goes gold, and it smells of lemons. You try a drop on the plant by the door. “Oh, thank HEAVENS,” says the plant. Amos fills four bottles. Now it has to be sent to every bed at the same time. All the water in the garden comes from one place." },
          { text: "It is thrown away.", ok: false, result: "Then it can't be used! It can be turned round: SUGAR instead of salt, LIGHT instead of dark. It goes gold, and it smells of lemons. You try a drop on the plant by the door. “Oh, thank HEAVENS,” says the plant. Amos fills four bottles. Now it has to be sent to every bed at the same time. All the water in the garden comes from one place." },
        ] },
      { type: "fight", at: "pump_house", foes: [homunculus], go: "Take the cure to the Pump House", text: "On top of the main pump sits a little man, no bigger than a bottle. He was made in one, and he was never finished: he has one ear, no knees and a terrible temper. “I was PROMISED LEGS,” he says. “I was told NEXT WEEK. That was in the SPRING.” He has been given one job: nobody is allowed to touch the pumps. He takes it very seriously, because it's the only thing that he's ever been given.", won: "He goes back into his bottle and pulls the cork in after him. You pour the gold water into the tank. But the wheel that lets the water into the hospital is on the other side of the wall. Only the nurse can turn it." },
      { type: "talk", at: "fever_house", npc: RUSK, go: "Speak to the nurse at the Fever House",
        scene: "At night in a glass house that is used as a hospital. The patients are planted in beds and are slowly turning into plants. The player has a cure in the water tank and needs the nurse, Clemency Rusk, to turn the wheel. She is under orders and very careful. If she is accused she won't help.",
        open: ["There are two rows of beds, with earth in them instead of sheets. A nurse with a watering can steps in front of you. “The patients mustn't be disturbed,” she says. Her hand is shaking a little.",
          "There are two long rows of beds, but they are full of earth instead of sheets. A nurse with a watering can stands in front of you. “I'm Clemency Rusk, the night nurse,” she says. “The patients mustn't be disturbed.” Her hand is shaking a little.",
          "There are two long rows of beds, and where the sheets should be there's earth. A nurse with a watering can has put herself squarely in your way. “The patients aren't to be disturbed,” she says. The can isn't quite steady."],
        goals: [
          { id: "ask", text: "Ask what is being done to the patients", rule: "The player has asked what is being done to the patients." },
          { id: "secret", text: "Find out what's really in the watering can", rule: "The player has asked about the can, the tonic, or why the patients are still alive." },
          { id: "valve", text: "Ask her to turn the wheel", rule: "The player has asked her to turn the wheel or to help with the cure." },
        ],
        script: [
          { say: ["Behind her a woman with leaves in her hair is trying to wave at Amos.", "Behind her, a woman with leaves in her hair is trying to wave at Amos. It is his sister, Dora.",
          "Behind her, a woman with leaves where her fringe ought to be is doing her best to wave at Amos."], options: {
            easy: [
              { text: "“What is being done to these people?”", ok: true, why: "“Is being done”: happening now. A question, not an accusation." },
              { text: "“What is doing to these people?”", ok: false, why: "Passive, in progress: “What is BEING DONE to these people?”" },
              { text: "“What are you doing to them, you monster?”", ok: false, why: "Good grammar, but she has closed her mouth. Ask without “you”: “What is being done…?”" }],
            mid: [
              { text: "“Could you tell me what is being done to these patients?”", ok: true, why: "Present continuous passive: “is being” + participle." },
              { text: "“Could you tell me what is been done to these patients?”", ok: false, why: "For something in progress: “is being done”." },
              { text: "“Could you tell me what is being doing to these patients?”", ok: false, why: "In the passive, the participle: “is being done”." }],
            full: [
              { text: "“May I ask what's being given to them, and on whose orders?”", ok: true, why: "“On whose orders?”: who decided it. It lets her out of the sentence." },
              { text: "“May I ask what's giving to them, and on whose orders?”", ok: false, why: "“What's BEING GIVEN to them”: passive, in progress." },
              { text: "“May I ask what's being given to them, and on who's orders?”", ok: false, why: "“WHOSE orders”. “Who's” is “who is”." }] } },
          { say: ["She looks at the door. “I'm sent orders every night,” she says. “They aren't signed. The patients are to be given the green tonic. Every day.” She stops.", "She looks at the door. “Every night, a letter with orders is pushed under that door,” she says. “It is never signed. It says that all the patients must be given the green tonic.” She stops, as if she wanted to say something else.",
          "Her eyes go to the door. “There's an order pushed under that every night,” she says. “There's never a name on it. They're to be given green tonic, every one of them, daily.” She seems about to say something else."], options: {
            easy: [
              { text: "“And have they been given it?”", ok: true, why: "“Have they been given”: present perfect passive. A very good question. She almost smiles." },
              { text: "“And have they been give it?”", ok: false, why: "Give, gave, GIVEN: “have they been given it?”" },
              { text: "“And have they given it?”", ok: false, why: "They don't give it, they RECEIVE it: “have they BEEN given it?”" }],
            mid: [
              { text: "“If they had been given it every day, they would be plants by now. What is really in the can?”", ok: true, why: "“If” + past perfect passive, and “would be” for the result now." },
              { text: "“If they would have been given it every day, they would be plants by now. What is really in the can?”", ok: false, why: "After “if”, past perfect: “if they had been given it”." },
              { text: "“If they had been gave it every day, they would be plants by now. What is really in the can?”", ok: false, why: "In the passive, the participle: “given”." }],
            full: [
              { text: "“They ought to have been trees by now. What's in the can?”", ok: true, why: "“Ought to have been”: it was expected, and it hasn't happened. You've noticed." },
              { text: "“They ought to be trees by now since weeks. What's in the can?”", ok: false, why: "“They ought to HAVE BEEN trees weeks ago.”" },
              { text: "“They ought to had been trees by now. What's in the can?”", ok: false, why: "After “ought to”, “HAVE been”." }] } },
          { say: ["“Sugar water,” she whispers. “For five months. I pour the tonic down the sink. The sink has flowers.” She is crying. “I can't cure them. I can only be slow.”", "“Sugar and water,” she whispers. “I've been doing it for five months. I throw the tonic away and give them this instead. It can't cure them, but at least it makes everything slower.” Her eyes are full of tears.",
          "“Sugar and water,” she whispers. “It's been five months. The tonic goes down the sink. You should see the sink.” Her eyes have filled. “I can't make them better. All I've been able to do is take my time.”"], options: {
            easy: [
              { text: "“They can be cured tonight, if this wheel is turned.”", ok: true, why: "“Can be cured”: modal + be + participle. That is all she needed." },
              { text: "“They can cured tonight, if this wheel is turned.”", ok: false, why: "“They can BE cured.”" },
              { text: "“They can be cured tonight, if this wheel will be turned.”", ok: false, why: "After “if”, the present: “if this valve IS opened”." }],
            mid: [
              { text: "“We have the cure in the water tank. They can be saved if you turn that wheel.”", ok: true, why: "A modal in the passive: “can be” + participle." },
              { text: "“We have the cure in the water tank. They can been saved if you turn that wheel.”", ok: false, why: "After a modal, “be”: “can be saved”." },
              { text: "“We have the cure in the water tank. They can be saved if you will turn that wheel.”", ok: false, why: "After “if”, the present: “if you turn that wheel”." }],
            full: [
              { text: "“You've kept them alive. Let it be finished. All we need is that wheel turned.”", ok: true, why: "“Need something opened”: need that somebody opens it. And she needed to be thanked." },
              { text: "“You've kept them alive. Let it be finished. All we need is that wheel turning.”", ok: false, why: "“Need the valve openED”: object + participle." },
              { text: "“You've kept them alive. Let it to be finished. All we need is that wheel turned.”", ok: false, why: "“Let it BE finished”, without “to”." }] } },
        ],
        end: ["Clemency Rusk puts down the watering can. She walks to the wall, and she turns the wheel with both hands. Gold water runs along the pipes. For a minute nothing happens. Then somebody sneezes. Then everybody sneezes. Dora Odell sits up in her bed with earth in her ears. “AMOS,” she says, “are those flowers DEAD?” They are. He has been holding them for a month.",
          "Clemency Rusk puts down the watering can. She goes to the wall, takes the wheel in both hands and turns it. The gold water starts to run along the pipes. For a minute nothing happens. Then somebody sneezes, and soon everybody is sneezing. Dora Odell sits up in her bed with earth in her ears. “Amos,” she says, “are those flowers dead?” They are. He has been holding them for a month.",
          "Clemency Rusk sets down her watering can. She goes to the wall, takes the wheel in both hands, and leans on it. There's a gurgle in the pipes, and the gold begins to run. For a minute there's nothing. Then there's a sneeze, and another, and then the whole ward is at it. Dora Odell sits bolt upright, with soil in her ears. “Amos,” she says, “are those flowers dead?” They are, rather. He's been holding on to them for a month."],
        fail: "“Everything is being done that can be done,” says the nurse. It sounds like something that she has learned by heart. She waters a man in a nightcap, and she waits for you to ask a better question." },
      { type: "choose", at: "fever_house", save: "enoch", go: "Speak to the last patient", npc: ENOCH,
        text: [`Everybody is awake, and looking for their shoes. Only one patient hasn't drunk. It's Enoch Pickett, who is eighty-one, and he has daisies in his beard.

“No, thank you,” he says.

You explain that he is being turned into a plant.

“I know,” he says. “It's lovely. My back's been hurting me for thirty years. Do you know when it stopped? When I was potted. And the begonias are very good company. They let you finish.”

His daughter is at the door. She has brought his coat. “Dad,” she says. “DAD. Drink it.”

Enoch looks at you. “I'm always being told what's good for me,” he says. “Nobody asks.”`,
        `Everybody is awake now, and they are looking for their shoes. Only one patient hasn't drunk the cure: Enoch Pickett, who is eighty-one and has daisies growing in his beard.

“No, thank you,” he says.

You explain to him that he is being turned into a plant.

“I know,” says Enoch, “and I'm enjoying it. I had a bad back for thirty years, and the day that I was put in this pot, it stopped hurting. Besides, the flowers are very good company. They let you finish your sentences.”

His daughter is standing at the door with his coat over her arm. “Dad,” she says. “Please drink it.”

Enoch looks at you. “All my life I have been told what is good for me,” he says. “It would be nice to be asked.”`,
          `They're all awake now, and hunting for their shoes. There's just the one who hasn't drunk his. That's Enoch Pickett. He's eighty-one, and there are daisies coming up in his beard.

“Not for me, thanks,” he says.

You explain, as tactfully as you can, that he's being turned into a plant.

“I'd noticed,” says Enoch. “I'm enjoying it. I've had a bad back for thirty years, you know, and the day that I was potted, it went. And you couldn't ask for better company than a begonia. They let you get to the end of a sentence.”

There's a woman in the doorway, with a man's coat over her arm. “Dad,” she says. “Dad. Drink it.”

Enoch turns his mild old eyes on you. “I've been told what's good for me my whole life long,” he says. “It'd be nice to be asked.”`],
        question: "What do you do?",
        choices: [
          { id: "stay", text: "Ask him what he'd like, and do that.", result: "“A bit more sun,” he says, “and the window open.” You and his daughter move the bed together. It takes her a long time to say anything. Then she takes off her gloves, sits down on the edge of the pot, and tells him about the grandchildren, and he listens to the end, and so do the begonias. She comes every Sunday now. She brings a watering can.", gift: { shards: 6 } },
          { id: "home", text: "Persuade him to drink it, for his daughter.", result: "He looks at her for a while, and he drinks. The daisies fall off one by one. He puts on the coat. At the door he stops, with one hand on his back. “There it is,” he says. “I'd forgotten.” His daughter takes his arm, and she thanks you, and then she thanks you again. The family have made a collection. He doesn't thank you. He is trying to remember what the begonias were saying.", gift: { shards: 10 } },
        ] },
    ],
    epilogueOn: "enoch",
    epilogue: { stay: "The Fever House has been given back its sheets. Visitors are admitted from two to four. One patient has asked not to be discharged, and he has been listened to.", home: "The Fever House has been given back its sheets. Visitors are admitted from two to four. In the village an old man with a bad back has been given a begonia. He says that it isn't the same one." },
    reward: { xp: 235, shards: 10, items: ["potion", "aegis"], piece: "ommery_sash", best: ["scroll"] },
  },

  m15_3: {
    code: "M15-3", bestAt: 6, title: "The Missing Leaves", kind: "Mystery", minutes: 15,
    about: "Eleven pages have been torn out of the Mistress's diary, and each of two men swears that it was the other.",
    intro: [`Hunter,

The garden of Ommery belongs to an alchemist called Isolde Averill. People call her the Mistress. That's what everybody says. But nobody has seen her for a long time. Her orders arrive in writing, every evening, in her beautiful hand.

In the Wardens' Lodge they keep her diary. Last week the warden opened it to dust it, and found that eleven pages had been torn out.

Two men could have done it. Dobbin Lasky, the warden, had the key of the cupboard. Osric Blunt, the bookkeeper, is paid by the Mistress, and he would prefer some things not to be read.

Each of them says that it was the other one.

I'd like to know who tore out those pages. And I'd like even more to know what was written on them.`,
      `Hunter,

The garden of Ommery belongs to an alchemist called Isolde Averill. Everybody calls her the Mistress. At least, that is what people say, because nobody has seen her for years. Every evening her orders arrive in writing, in her beautiful hand.

Her diary is kept in the Wardens' Lodge. Last week it was taken down to be cleaned, and somebody noticed that eleven pages had been torn out.

It could have been done by either of two men. Dobbin Lasky, the warden, has the only key to the cupboard where the diary is kept. Osric Blunt, the bookkeeper, looks after the money of the garden, and there may be things in the diary that he doesn't want anybody to read. Each of them says that it was the other one.

I would like to know who tore out those pages and, above all, what was written on them. Look at the diary first.`,
          `Hunter,

The garden at Ommery is run by its Mistress, an alchemist by the name of Isolde Averill. That, at least, is what one's told. It turns out that it's been quite some time since anybody set eyes on her. Her orders are sent round every evening, in that lovely handwriting of hers.

Her diary's kept over at the Wardens' Lodge. When it was taken down last week to be dusted, it was found to be eleven pages short.

It could have been done by one of two people. Dobbin Lasky, the warden, has the only key to the cupboard. Osric Blunt keeps the books, is paid by the Mistress, and may well feel that there are things which are better left unread.

Each of them is quite sure that it was the other.

I should like to know who tore those pages out. I should like still more to know what was on them.`],
    steps: [
      { type: "read", at: "wardens_lodge", title: "The diary", npc: { name: "Dobbin Lasky, warden", sprite: "npc_lasky" }, go: "Look at the diary in the Wardens' Lodge",
        text: [`Lasky puts the diary on the table. He is holding it upside down.

You turn it round. The first half is written like this:

“I pruned the roses today. I cut my thumb. I shouted at Blunt.”

Then there are eleven torn edges. And after them:

“The roses were pruned. A thumb was cut. Mr Blunt was spoken to.”

The handwriting is the same. It is perhaps a little better.

“I never touched it!” says Lasky. “I wouldn't know WHICH pages to tear!” He goes red. “I mean, they all look the same to me,” he says. “Pages.”`,
        `Lasky puts the diary on the table in front of you. It is upside down, but he doesn't seem to notice.

You turn it round. The first half is written like this: “I pruned the roses today. I cut my thumb. I shouted at Blunt, and I enjoyed it.”

Then there are the edges of eleven pages that have been torn out. After them, the diary continues like this: “The roses were pruned. A thumb was cut. Mr Blunt was spoken to.”

The handwriting is the same. If anything, it is even more beautiful than before.

“I never touched it!” says Lasky. “I wouldn't know which pages to tear out!” Then his face turns red. “I mean, they all look the same to me,” he says.`,
          `Lasky sets the diary down in front of you. It's upside down, and he doesn't appear to have noticed.

You turn it the right way up. “I pruned the roses today,” the first half goes. “I cut my thumb. I lost my temper with Blunt, and I enjoyed it.” It's all like that.

Then come eleven torn edges. And after those, “The roses were pruned. A thumb was cut. Mr Blunt was spoken to.”

It's the same hand. If anything it's a shade more beautiful.

“I never laid a finger on it!” says Lasky. “I wouldn't know which ones to tear!” And he turns a deep red. “What I mean to say is that they all look alike to me,” he adds. “Pages do.”`],
        question: "What has changed in the diary?",
        choices: [
          { text: "Before, “I” did things. Afterwards, things “were done”.", ok: true, result: "Two hundred pages of “I, I, I”, and then not a single one. The hand is the same, but the PERSON has gone out of the sentences. And Lasky? A man who holds a book upside down and can't tell one page from another couldn't have chosen eleven of them. He can't read. You don't say it aloud. The ink may be able to tell you more, and ink is made in the Drying House." },
          { text: "The handwriting.", ok: false, result: "The hand is the same! Look at the VERBS. “I pruned”, and then “were pruned”. The person has gone out of the sentences. And a man who holds a book upside down couldn't have chosen eleven pages. Lasky can't read. You don't say it aloud. The ink may be able to tell you more, and ink is made in the Drying House." },
          { text: "She's in a better mood.", ok: false, result: "She isn't in ANY mood. That's just it! “I shouted”, and then “was spoken to”: the person has gone out of the sentences. And a man who holds a book upside down couldn't have chosen eleven pages. Lasky can't read. You don't say it aloud. The ink may be able to tell you more, and ink is made in the Drying House." },
        ] },
      { type: "read", at: "drying_house", title: "Two inks", prop: "ui_match", go: "Compare the inks in the Drying House",
        text: [`Three inks are made here. There is a list on the door:

“IRON INK: is made from nails. It is black, and it turns brown after some years.
BERRY INK: is made from berries. It is eaten by mice.
SAP INK: is made from the blood of plants. It is never sold, because it stays alive. If you breathe on it, it moves.”

You breathe on the first half of the diary. Nothing. It is brown.

You breathe on the second half. All the letters turn a little, like flowers, towards your mouth.`,
        `Three kinds of ink are made here, and they are described in a list on the door:

“Iron ink is made from old nails. It is black at first, but it turns brown after some years.
Berry ink is made from berries. Mice like to eat it.
Sap ink is made from the juice of living plants. It is never sold, because it never completely dies. If you breathe on it, it moves.”

You breathe on a page from the first half of the diary. The ink is brown, and nothing happens.

Then you breathe on a page from the second half. All the letters turn slowly towards your mouth, in the same way that flowers turn towards the sun.`,
          `There are three sorts of ink made on the premises, according to a list on the back of the door.

“Iron ink. Made from nails. Goes on black, and browns with age. Berry ink. Made from berries. Tends to be eaten by mice. Sap ink. Drawn from the living plant. Not for sale, since it never altogether dies. When breathed on, it can be seen to move.”

You breathe on a page from the first half. It's gone brown, and it stays where it is.

You turn past the torn edges, and you breathe again. Every letter on the page leans over, very slightly, as flowers do, to see where the warmth is coming from.`],
        question: "What does the ink tell you?",
        choices: [
          { text: "The second half was written by somebody else, who uses sap.", ok: true, result: "Isolde Averill wrote with iron. Somebody else has learned to copy her hand and writes with the blood of plants. So these orders, every evening, for years… You shut the book quickly, because the letters are still looking at you. When a page is torn out, it has to be put somewhere. In a garden nothing is wasted. It's composted." },
          { text: "She ran out of iron ink.", ok: false, result: "There are two hundred bottles of it on the shelf! No. Different ink, different verbs: it was a different WRITER. Somebody has learned to copy her hand. You shut the book quickly, because the letters are still looking at you. When a page is torn out, it has to be put somewhere. In a garden nothing is wasted. It's composted." },
          { text: "It was written by mice.", ok: false, result: "They only eat the berry one. Think: different ink, different verbs… It was a different WRITER. Somebody has learned to copy her hand. You shut the book quickly, because the letters are still looking at you. When a page is torn out, it has to be put somewhere. In a garden nothing is wasted. It's composted." },
        ] },
      { type: "fight", at: "compost_pits", foes: [stitched], go: "Look for the pages in the Compost Pits", text: "You see white paper among the potato skins. You pull. It is held at the other end. Something enormous sits up in the smoke. It has been made of several people, by somebody who sewed very neatly. It has two left hands. One of them is holding your paper, and it isn't going to share.", won: "It falls apart, tidily, along the seams. You've got one of the pages. It has the same sentence on it twenty times. The first is like something written by a spider. The last one is perfect. “I am the Mistress. I am the Mistress. I am the Mistress.” These weren't secrets. Somebody was PRACTISING, to copy her handwriting. And then they tore the pages out, because they were ashamed of the first ones." },
      { type: "read", at: "turnstile_gate", title: "In and out", prop: "ui_read", go: "Check the register at the Turnstile Gate",
        text: [`Everybody is counted at the gate. You look for the year when the diary changes.

“3 MAY. In: Mr Blunt. Out: Mr Blunt.
4 MAY. Out: MISTRESS AVERILL, with a travelling bag. Remarks: was crying. Left the door of the Grafting Hall open.
5 MAY. In: nobody. Out: nobody.
7 MAY. In: Mr Blunt.”

You go on, page after page, year after year. You are looking for the words “In: Mistress Averill”.

You remember the first page after the torn edges. It had a date. It was the 7th of May.`,
        `Everybody who goes in or out of the garden is written down in a book at the gate. You look for the year in which the diary changes:

“3 May. In: Mr Blunt. Out: Mr Blunt.
4 May. Out: Mistress Averill, with a big travelling bag. She was crying. She left the door of the Grafting Hall open.
5 May. In: nobody. Out: nobody.
7 May. In: Mr Blunt.”

You go on reading, page after page. There are seven years of names, and you are looking for the words “In: Mistress Averill”, but you never find them.

Then you remember the first page of the diary after the torn edges. It was written on the seventh of May.`,
          `Whoever goes through the gate is entered in the register. You turn up the year in which the diary changes.

“3 May. In, Mr Blunt. Out, Mr Blunt. 4 May. Out, Mistress Averill, carrying a travelling bag. Had been crying. Grafting Hall left unlocked. 5 May. In, none. Out, none. 7 May. In, Mr Blunt.”

You turn over, and go on turning. There are seven years of it. There's an “In” that you're looking for, and it isn't on this page either, or on the next.

And you think of the first entry after the torn edges, the one about the roses. It had been dated. It was dated the seventh of May.`],
        question: "What does the register prove?",
        choices: [
          { text: "The Mistress left three days before the new diary began, and she never came back.", ok: true, result: "For seven years the garden has been run by somebody who isn't Isolde Averill. Somebody who was already INSIDE, because nobody else came in. It isn't Lasky, who can't write. It isn't Blunt: he goes home at six. But Blunt has been paid by them all this time. He must have wondered." },
          { text: "The Mistress came back in secret.", ok: false, result: "EVERYBODY is counted. She went out on the 4th with a travelling bag, and she was never counted in again. On the 7th somebody else began to write. It was somebody who was already INSIDE. It isn't Lasky, who can't write, and Blunt goes home at six. But Blunt has been paid by them all this time. He must have wondered." },
          { text: "Mr Blunt wrote the diary.", ok: false, result: "He came in on the 7th and went home at six. He's lazy, and that diary was written at night. No: she LEFT, on the 4th, and she never came back. It was somebody who was already INSIDE. But Blunt has been paid by them all this time. He must have wondered." },
        ] },
      { type: "talk", at: "still_room", npc: BLUNT, go: "Question Osric Blunt in the Still Room",
        scene: "In a room full of copper pots and jam jars. The player questions the bookkeeper Osric Blunt about the orders that have been written for seven years in the Mistress's hand. He tries to hide behind the passive voice, and the player has to ask who did things.",
        open: ["Osric Blunt is counting money into a jam jar. “The accounts are in perfect order,” he says at once. You haven't asked. “If anything was taken, it was put back.”",
          "Osric Blunt, the bookkeeper, is putting coins into a jam jar. “All the accounts are in perfect order,” he says, although you haven't asked him anything. “If any money was taken, it has been put back.”",
          "Osric Blunt is dropping coins into a jam jar. “You'll find that the accounts are in perfect order,” he says, before you've got your mouth open. “If anything should have been removed, it will have been put back.”"],
        goals: [
          { id: "who", text: "Ask who gives him his orders", rule: "The player has asked who sends the orders or by whom he is paid." },
          { id: "knew", text: "Ask if he knew that it wasn't the Mistress", rule: "The player has asked whether he knew or suspected." },
          { id: "torn", text: "Ask what he knows about the torn pages", rule: "The player has asked about the torn pages or who tore them." },
        ],
        script: [
          { say: ["He puts the lid on the jar. “Remedies are sold. Money is received. It's all very simple.”", "He closes the jar. “Medicines are sold, and money is received. It is all very simple,” he says. You notice that he never says who does these things.",
          "He screws the lid down. “Remedies are sold,” he says. “Payment is received. I can't think what there is to add.”"], options: {
            easy: [
              { text: "“Who are your orders written by?”", ok: true, why: "“Who… by?”: asking for the person who is hiding behind the passive." },
              { text: "“Who are your orders written?”", ok: false, why: "You need “by” at the end: “Who are they written BY?”" },
              { text: "“Who does your orders written by?”", ok: false, why: "Passive: “Who ARE your orders written by?”" }],
            mid: [
              { text: "“I'd like to know who your orders are written by.”", ok: true, why: "An indirect question in the passive: normal word order, and “by” at the end." },
              { text: "“I'd like to know who are your orders written by.”", ok: false, why: "In an indirect question, normal word order: “who your orders are written by”." },
              { text: "“I'd like to know who your orders are written.”", ok: false, why: "“By” is missing: “who your orders are written by”." }],
            full: [
              { text: "“Received by whom, Mr Blunt?”", ok: true, why: "“By whom?”: two words, and the whole passive falls down." },
              { text: "“Received by who's, Mr Blunt?”", ok: false, why: "“By WHOM?”" },
              { text: "“Received from whom by, Mr Blunt?”", ok: false, why: "“Received BY WHOM?”" }] } },
          { say: ["There is a drop of sweat on his nose. “Notes are… left under my door,” he says. “In the Mistress's hand. They're extremely polite.”", "He begins to sweat. “I find notes under my door,” he says. “They are written in the Mistress's handwriting, and they are always extremely polite.”",
          "A bead of sweat has appeared at the end of his nose. “I find notes,” he says. “Under the door. It's her handwriting. They couldn't be more courteous.”"], options: {
            easy: [
              { text: "“Did you know that they weren't written by her?”", ok: true, why: "“Weren't written by her”: past passive, negative." },
              { text: "“Did you know that they didn't written by her?”", ok: false, why: "Passive: “they WEREN'T written by her”." },
              { text: "“Did you knew that they weren't written by her?”", ok: false, why: "After “did”, the base form: “Did you KNOW…?”" }],
            mid: [
              { text: "“Didn't you realise that they had been written by somebody else?”", ok: true, why: "Past perfect passive: “had been” + participle." },
              { text: "“Didn't you realise that they had been wrote by somebody else?”", ok: false, why: "The participle of “write” is “written”." },
              { text: "“Didn't you realise that they had written by somebody else?”", ok: false, why: "“Been” is missing: “had been written”." }],
            full: [
              { text: "“It never occurred to you that they might have been written by someone else?”", ok: true, why: "“Might have been written”: a possibility in the past, passive. It had occurred to him every night." },
              { text: "“It never occurred you that they might have been written by someone else?”", ok: false, why: "“It occurred TO you.”" },
              { text: "“It never occurred to you that they might have written by someone else?”", ok: false, why: "“Might have BEEN written.”" }] } },
          { say: ["“I didn't ASK,” says Blunt. He sits down on a sack of money. “She'd have written ‘Blunt, you idiot’. These say ‘Dear Mr Blunt’. I knew. Of course I knew. But I was being paid.”", "“I didn't ask,” says Blunt, and he sits down on a sack of money. “The Mistress used to call me an idiot in every note. These all begin with ‘Dear Mr Blunt’. Of course I knew that it wasn't her! But I was being paid, so I kept quiet.”",
          "“I didn't ask,” says Blunt, and he subsides on to a sack of money. “She used to put ‘Blunt, you oaf’. These all begin ‘Dear Mr Blunt’. Naturally I knew. But one was being paid, you see. One was being thanked.”"], options: {
            easy: [
              { text: "“And who tore out the pages?”", ok: true, why: "“Who” is the subject, so no “did”: “Who tore…?”" },
              { text: "“And who did tear out the pages?”", ok: false, why: "When “who” is the subject, no “did”: “Who TORE out the pages?”" },
              { text: "“And who the pages were torn out?”", ok: false, why: "“Who tore out the pages?” Or: “Who were they torn out BY?”" }],
            mid: [
              { text: "“So who were the pages torn out by?”", ok: true, why: "A passive question: “Who were they torn out by?”" },
              { text: "“So who the pages were torn out by?”", ok: false, why: "In a direct question, the verb goes before the subject: “who were the pages…”" },
              { text: "“So who were the pages tore out by?”", ok: false, why: "The participle of “tear” is “torn”." }],
            full: [
              { text: "“Then who was it that had the pages torn out?”", ok: true, why: "“Who was it that…?”: it puts all the weight on the person." },
              { text: "“Then who was it that had the pages tear out?”", ok: false, why: "“Have something TORN out”: object + participle." },
              { text: "“Then who was it had been the pages torn out?”", ok: false, why: "“Who was it THAT had the pages torn out?”" }] } },
        ],
        end: ["“They weren't torn out by me!” says Blunt. “I saw it. Once. I'd forgotten my hat. It was sitting in the lodge with the diary on its knees. It was enormous, and it was crying. It said, ‘The letters are so ugly.’” He wipes his face. “And then it saw me, and it held the door open for me. It said, ‘Mind the step.’” He opens a cupboard. Inside there are seven years of notes, in seven boxes. “I kept them all,” he says. “In case anybody ever asked.”",
          "“Not by me!” says Blunt. “But I saw it happen. One night I went back for my hat, and there was something sitting in the lodge with the diary on its knees. It was enormous, and it was crying. ‘The letters are so ugly,’ it said. Then it saw me, and it held the door open for me!” He dries his face and opens a cupboard. Inside, there are seven boxes, one for each year. “I have kept all the notes,” he says, “in case anybody ever asked for them.”",
          "“It certainly wasn't me!” says Blunt. “I saw it, though. Just the once. I'd gone back for my hat. It was sitting in the lodge with the diary on its knees, the size of a wardrobe, and it was weeping. ‘The letters are so ugly,’ it said. And then it caught sight of me, and it got up, and do you know, it held the door? ‘Mind the step,’ it said.” He unlocks a cupboard. There are seven boxes in it, for seven years. “I've kept every one,” he says. “In case it should ever be asked for.”"],
        fail: "“It is felt,” says Blunt, “that these matters would be better left.” He turns a jar round so that the label faces the wall. He's hiding in the grammar. Ask him WHO." },
      { type: "choose", at: "still_room", save: "accounts", go: "Decide what to do with Osric Blunt", npc: { name: "Osric Blunt, bookkeeper", sprite: "npc_blunt" },
        text: [`So the pages weren't torn out by the warden, and they weren't torn out by the bookkeeper. They were torn out by whoever wrote them: somebody very large, who lives in the Grafting Hall, and who is ashamed of having been a beginner.

Now there is Blunt. Behind him there are two hundred jam jars full of money. It was paid by sick people.

“You could tell the village,” he says. “They'd get it all back. I'd get… well.” He looks at the window, and thinks about pitchforks.

“Or you could have the notes,” he says. “All seven years. Every order that was ever given: what was done, and what was done next. I should think that whoever goes up to that Hall one day would be very glad of them. But they aren't free. Nothing's been free in here for a long time.”`,
        `So the pages weren't torn out by the warden or by the bookkeeper. They were torn out by the same person who had written them: somebody very large, who lives in the Grafting Hall and was ashamed of those first ugly letters.

But there is still Blunt. On the shelves behind him there are two hundred jars full of money, and all of it was paid by people who were ill.

“You could tell the village,” he says. “They would get their money back, and I would get…” He looks nervously at the window. “Well, you can imagine.

“Or I could give you the notes. They contain every order of the last seven years: what was done, and what was done next. If somebody ever has to face that thing in the Grafting Hall, they could be very useful. But then you would have to keep my secret.”`,
          `It wasn't the warden, then, and it wasn't the bookkeeper either. Those pages were torn out by the hand that had written them. It belongs to somebody very large, who lives in the Grafting Hall, and who couldn't bear to have been a beginner.

Which leaves Blunt. There are some two hundred jam jars on the shelves behind him, all full, and all of it was paid over by people who were ill.

“You might tell the village,” he says. “They'd be given it back. I'd be given…” He glances at the window, plainly thinking of pitchforks. “Well.”

“Alternatively,” he says, “there are the notes. That's seven years of orders. What was done, what was done after that, never once out of sequence. If anyone were ever going up to that Hall, I'd imagine that they'd be glad of them. I couldn't just let them go, of course. My discretion would have to be matched by yours.”`],
        question: "What do you choose?",
        choices: [
          { id: "expose", text: "Tell the village where the money is.", result: "The jars are carried down the hill by a long line of people. Each jar has a name on it: Blunt was a thief, but he was a very orderly one. Everybody is given back what they paid. Blunt is given a spade, and an allotment next to Nettie Dunmore's. The seven boxes are burnt in the excitement. “Were they important?” somebody asks.", gift: { shards: 11 } },
          { id: "quiet", text: "Say nothing, and take the notes.", result: "Seven boxes. You read them all night. What frightens you isn't that they are cruel. It's that they're kind. “The patient was tucked in.” “The patient was told a story.” By morning you know the order of every step, as you know a song. In the village people go on paying. When they ask you what you found out, you tell them that it's being looked into.", gift: { items: ["scroll", "amulet"] } },
        ] },
    ],
    epilogueOn: "accounts",
    epilogue: { expose: "The missing pages have been explained, and two hundred jam jars have been given back. Dobbin Lasky is being taught to read by a bookkeeper with blisters.", quiet: "The missing pages have been explained, to you. Osric Blunt has bought more jars. Seven boxes of very polite notes are under your bed, and sometimes, when you breathe, they move." },
    reward: { xp: 255, shards: 11, items: ["scroll", "amulet"], piece: "ommery_cuffs", best: ["potion"] },
  },

  m15_4: {
    code: "M15-4", bestAt: 6, title: "You Have Been Selected", kind: "The appointment", minutes: 16, after: ["m15_1", "m15_2", "m15_3"],
    about: "Once a week somebody in Ommery is sent a very kind letter. This week it's you.",
    intro: [`Hunter,

This arrived for you this morning. I'm sorry. I opened it, because it was moving.

“Dear friend,
We are pleased to inform you that you HAVE BEEN SELECTED.
You are expected at the Grafting Hall. Nothing needs to be brought. Everything will be provided.
You will be treated with care.”

It isn't signed.

A letter like this is sent to Ommery once a week. The people who go come home again. But they aren't the same. One has leaves. One has somebody else's hand.

The village has asked me to ask you something terrible. They'd like you to accept.

Go to the garden. Before you keep the appointment, find out who is writing these letters, and what they've got ready for you.`,
      `Hunter,

This letter arrived for you this morning. I'm sorry that I opened it, but it was moving.

“Dear friend, we are pleased to inform you that you have been selected. You are expected at the Grafting Hall. You don't need to bring anything, because everything will be provided. You will be treated with care.”

It isn't signed.

Every week, somebody in Ommery is sent a letter like this one. The people who go do come home, but they have been changed. One man has leaves, and one woman has been given a hand that used to belong to her neighbour.

The village has asked me to ask you something terrible: they would like you to accept.

Before you go to the Grafting Hall, speak to the people who have been there. Find out who writes these letters, and what has been prepared for you.`,
          `Hunter,

This came for you this morning. You'll have to forgive my having opened it. It was moving about.

“Dear friend, we are delighted to inform you that you have been selected. You are expected at the Grafting Hall at your convenience. There is no need to bring anything, as everything will be provided. You will be treated with care.”

You'll observe that it hasn't been signed.

Somebody in Ommery is sent one of these every week. They do come back, the ones who go. It's just that they've been altered. There's a man with leaves. There's a woman who's been given a hand that used to be her neighbour's.

I've been asked by the village to ask you something quite dreadful. They were hoping that you might accept.

So go. But before you keep that appointment, I'd find out who writes these, if I were you. And I'd want to see what's been got ready.`],
    steps: [
      { type: "read", at: "allotments", title: "The others who were selected", npc: NETTIE, go: "Speak to the neighbours at the allotments",
        text: [`Four neighbours are sitting on boxes. They have all been selected.

“I was given a cup of tea,” says a man with leaves. “I was asked if I was comfortable.”
“I was told a story,” says a woman with two different hands. “I was sewn very gently.”
“I was thanked,” says a third.

“By WHOM?” you ask.

They look at each other. Nobody had thought of that.

“It never said,” says the man with leaves slowly. “It just told us what was being done. All the time. In a nice voice. When I asked who it was, it dropped the scissors.”`,
        `Four neighbours are sitting on boxes. All of them have been selected at some time.

“I was brought a cup of tea,” says a man with leaves. “I was asked if I was warm enough.” “I was told a story,” says a woman with two different hands, “and I was sewn very gently.” “I was thanked for coming,” says another one.

“By whom?” you ask.

They look at each other in surprise. Nobody has ever thought about that.

“It never told us,” says the man with leaves slowly. “It explained everything that was being done, all the time, in a very nice voice. But it never said who was doing it. When I asked, it dropped its scissors.”`,
          `There are four of them, sitting about on upturned boxes, and they've all been selected at one time or another.

“I was brought a cup of tea,” says the man with the leaves. “I was asked if I was warm enough.” “I was read to,” says a woman whose hands don't match. “It was ever so gentle, the sewing.” “I was thanked for coming,” offers somebody else.

“By whom?” you say.

They look at one another. It's clear that it hadn't come up.

“It never said,” says the man with the leaves, slowly. “It told you what was being done, the whole way through, in this lovely calm voice. It's just that it never said who by. I did ask, now that I think of it. It dropped the scissors.”`],
        question: "What is important in what they say?",
        choices: [
          { text: "It is frightened by the question “who?”.", ok: true, result: "It is kind, it is careful, it always tells you what is being done, and it never, ever says “I”. And when somebody asked, it dropped the scissors. You write that down. “Everything that's left over is thrown in the compost,” says the woman with two hands. She looks at one of them. “Everything,” she says." },
          { text: "It makes good tea.", ok: false, result: "It does, everybody agrees about the tea. But think! “I was given, I was told, I was sewn”: by WHOM? It never says. And when somebody asked, it dropped the SCISSORS. That question frightens it. “Everything that's left over is thrown in the compost,” says the woman with two hands." },
          { text: "It hates the village.", ok: false, result: "It thanked them for coming! No. It is kind, and that's the terrible part. But it never says “I”. And when somebody asked who it was, it dropped the SCISSORS. That question frightens it. “Everything that's left over is thrown in the compost,” says the woman with two hands." },
        ] },
      { type: "read", at: "compost_pits", flag: "whom", title: "The numbers", prop: "ui_mistakes", go: "Look for remains at the Compost Pits",
        text: [`You put your scarf over your nose and you dig. Under the potato skins you find old labels, hundreds of them.

“NO. 38: mandrake. Was cut in May. Died.
NO. 39: mandrake. Was cut in May. Died.
NO. 41: Mr Holroyd, baker. Was treated with care.
NO. 42: Miss Odell. Was treated with care.
NO. 43: …”

Up to number 39 they are plants, and the ink is brown. From 41 they are people, and the ink is green.

You look for a long time. One of the numbers isn't there.`,
        `You cover your nose with your scarf and start to dig. Under the potato skins you find hundreds of old labels:

“No. 38, a plant. It was cut in May. It died.
No. 39, a plant. It was cut in May. It died.
No. 41, Mr Holroyd, baker. He was treated with care.
No. 42, Miss Odell. She was treated with care.”

Up to number 39, they are all plants, and the ink is brown. From number 41 on, they are all people, and the ink is green.

You put all the labels in order on the ground, from one to ninety. Only one of them is missing.`,
          `You tie your scarf across your nose and start digging. A foot down, beneath the potato peelings, it's nothing but labels. There must be hundreds.

“No. 38, mandrake. Cut back in May. Died. No. 39, mandrake. Cut back in May. Died. No. 41, Mr Holroyd, baker. Treated with care. No. 42, Miss Odell. Treated with care.”

As far as thirty-nine they're all plants, and the ink's gone brown. From forty-one on they're people, and the ink is green.

You go through them again on your knees, laying them out in rows. You've got them all the way up to ninety. There's just the one that you can't find.`],
        question: "Why isn't number 40 there?",
        choices: [
          { text: "Because number 40 is still wearing it. It's the writer.", ok: true, result: "Thirty-nine plants were cut, and they died. The fortieth didn't. It was the last thing that was ever done by the Mistress, and the first of all the others was done by IT. So when it hides behind “it was done”, you'll know what to ask. By whom? By you, number forty. You wash your hands, twice." },
          { text: "Because it was lost.", ok: false, result: "In a garden where everything is labelled? Nothing is lost here! But by now the labels are all mixed up, and it's getting dark, and something is moving under the turnips. You can come back and count them again. You wash your hands, twice." },
          { text: "Because the Mistress couldn't count.", ok: false, result: "She counted to thirty-nine without any trouble. No, number forty is SOMEWHERE. But by now the labels are all mixed up, and it's getting dark, and something is moving under the turnips. You can come back and count them again. You wash your hands, twice." },
        ] },
      { type: "read", at: "labelled_beds", flag: "label", title: "A place for you", prop: "grave_sign", go: "Find out what has been prepared in the Labelled Beds",
        text: [`At the end of the last row a new bed has been dug. The earth has been warmed. It is exactly your size. There is a small cushion.

On the label there's a number, 91. The rest of it is blank.

You put one foot in, only to see. White roots come up at once and touch your boot. They feel all over it, like the fingers of a blind man. They find the label. They read: 91. They begin to close.

You jump out. Next to the bed is an old plum tree, with a label that says “GRANDMOTHER'S PLUM. PLANTED BY JOE.” The roots go round that one. They don't touch it.`,
        `At the end of the last row, somebody has prepared a new bed. The earth is warm, it is exactly as long as you are, and there is even a small cushion.

There is a label with the number 91 on it. The rest of the label is blank.

You put one foot in the bed, just to see what happens. Some white roots come up immediately and touch your boot, like the fingers of a blind man. They find the label, they read the number, and slowly they begin to close round your leg.

You pull your foot out. Next to the bed there is an old tree with another label, written by a child: “Granny's tree. It was planted by Joe.” The roots go round that tree, but they don't touch it.`,
          `A new bed's been dug at the end of the last row. The soil has been warmed. It's precisely your length. A small cushion has been thoughtfully provided.

The label's already up. It says 91, and apart from that it's blank.

You put a foot in, purely out of interest. White roots come up on the instant and go feeling over your boot, the way that a blind man's fingers might. They find their way to the label. They read it. And they begin, without any hurry, to close.

You get your foot back. There's an old plum tree next door, and it's got a label too, in a child's writing. “Granny's plum,” it says. “Planted by Joe.” You notice that the roots go all the way round it. They haven't touched it.`],
        question: "How can you protect yourself from the roots?",
        choices: [
          { text: "Write my own name on the label, and wear it.", ok: true, result: "They only drink what has a number. You turn the label over, you write your name in big letters, and under it: “PLANTED BY NOBODY.” You hang it round your neck. The roots come up, they read it, and they go down again. One of them, you'd swear, shakes your hand." },
          { text: "Wear thicker boots.", ok: false, result: "They can read, and they like leather. It's the NUMBER that they come for. Look at Joe's plum: it has a name! But before you can write anything, the roots have pulled the pen out of your hand. You can come back for it. You'll have to go on as you are." },
          { text: "Take away the cushion.", ok: false, result: "Now it's only less comfortable. It's the NUMBER that they come for. Look at Joe's plum: it has a name! But before you can write anything, the roots have pulled the pen out of your hand. You can come back for it. You'll have to go on as you are." },
        ] },
      { type: "fight", at: "moth_lawn", foes: [moth], go: "Cross the Moth Lawn at night", text: "The white flowers have opened. You put out your lamp, but there's a light in the Grafting Hall, and everything on the lawn is flying towards it, and you are in the way. The first one is as big as a door. There is a skull drawn on its back, very well drawn, and when it opens its wings the skull opens its mouth.", won: "It falls among the white flowers and folds itself up like a letter. On the other side of the grass is the glasshouse. The lamps are lit. You are, you notice, exactly on time." },
      { type: "choose", at: "grafting_hall", go: "Look through the glass of the Grafting Hall", title: "The one who writes the letters", prop: "shrine",
        text: [`You clean a small circle on the wet glass.

It's as tall as the roof. It has a body like a root, inside a white coat that was made for somebody much smaller. It has twelve arms, and they are all different: one has a tattoo, and one has a wedding ring.

It is writing. Two of the hands hold the paper still. One hand writes, very slowly, with its tongue out. (It has a tongue.) When it has finished, it looks at the letter for a long time. Then it takes another sheet and writes the same thing again, because the T wasn't quite right.

Round its neck there is a label. NO. 40.

It looks at the door. It moves your chair a little nearer to the fire.`,
        `You clean a small circle on the wet glass and look inside.

It is so tall that it almost touches the roof. Its body is like a huge pale root, inside a white coat that was made for somebody much smaller. It has twelve arms, and all of them are different. One of them is still wearing a wedding ring.

It is writing a letter. Two of its hands hold the paper, and another one moves the pen very slowly. When it finishes, it looks at the letter for a long time. Then it takes a clean sheet and writes the whole thing again, because it didn't like the letter T.

There is a label round its neck: “No. 40”.

It looks at the door, as if it were waiting for somebody. Then it moves a chair a little closer to the fire. The chair is for you.`,
          `You rub a clear patch on the wet glass.

It has to stoop, to fit beneath the roof. There's a great pale root of a body, inside a white coat that was cut for somebody half the size, and there are twelve arms, no two of which match. One's got a tattoo of an anchor. One's still got its wedding ring.

It's writing. A couple of the hands are holding the paper flat, and another has the pen, and it's going very slowly, with the tip of its tongue out. When it's finished, it holds the letter to the light and looks it over. Then it takes a clean sheet and does it all again. It wasn't happy with the T.

There's a label round its neck. You can read it from here. “No. 40.”

It glances at the door. Then it reaches out with one of its hands and moves the visitor's chair a little closer to the fire.`],
        question: "You know who writes the letters. What now?",
        choices: [
          { text: "Leave a note under the door: “The visit has been postponed.”", result: "You watch a hand come out and pick it up. There is a silence. “How considerate,” says a gentle voice. “We were told.” The chair is moved back. Get ready, and come back when you feel strong enough." },
          { text: "Go away across the grass without a sound.", result: "When you look back, it is still sitting there, with the tea getting cold, looking at the door. It waits until midnight. Then it covers the pot, so that it will be warm tomorrow. Get ready, and come back when you feel strong enough." },
        ] },
    ],
    reward: { xp: 335, shards: 17, items: ["potion", "aegis"], piece: "ommery_staff", best: ["amulet"] },
  },

  // Solo toca cuando la última misión ha dejado algo pendiente en la nave de cristal.
  m15_5: {
    code: "M15-X", hunt: true, title: "The Appointment", kind: "Boss hunt", minutes: 15, after: ["m15_4"], bestAt: 9,
    about: "Go back to the Grafting Hall. You are expected.",
    intro: [`Hunter,

Another letter has come. “We quite understand that the visit was postponed. The tea has been kept warm.”

You know who writes them now. And as long as it goes on writing, somebody from Ommery will be selected every week.

There is nothing to find out this time. Go from the gate to the Grafting Hall, and go in when you are ready.

If something was missing the last time, you can still look for it on the way. When you arrive, you will see a list of what helps you and what you don't have.

Take potions. Good luck.`,
      `Hunter,

Another letter has arrived for you. “We completely understand that the visit had to be postponed. The tea has been kept warm for you.”

Now you know who writes them. As long as those letters go on being written, somebody from Ommery will be selected every week.

This time there is nothing to investigate. Walk from the gate to the Grafting Hall, and go in when you feel ready.

If there was something that you didn't manage to do last time, you can still do it on the way. When you arrive, you will see a list of the things that will help you and the things that you are missing.

Take some potions with you. Good luck.`,
          `Hunter,

You've been sent another. “We entirely understand that the visit had to be postponed. The tea has been kept warm for you.”

You know who's behind them now. And for as long as those letters go on being written, somebody from Ommery is going to be selected, week after week.

There's nothing left to be found out. Make your way from the gate to the Grafting Hall, and go in when you feel ready.

If there was anything you had to do without last time, it's still out there and worth a detour. When you arrive you'll see a list of what you have on your side and what you're missing.

Take potions. Good luck.`],
    steps: [{ type: "lair", at: "grafting_hall", go: "Go to the Grafting Hall and keep the appointment" }],
    reward: { xp: 300, shards: 17, items: ["potion", "amulet"] },
  },
};

// Sucesos de los puntos del jardín. Acertar da el premio; fallar cuesta algo de vida.
export const OMMERY_EVENTS = [
  { title: "A thirsty pot", prop: "potion", prize: { items: ["potion"] },
    text: ["A flowerpot is standing in the middle of the path. On the label: “TO BE WATERED. NOT TO BE TALKED TO.” The plant is completely dry. It is clearly dying to say something.",
      "There is a flowerpot in the middle of the path, with a label: “This plant must be watered. It must NOT be spoken to.” The plant is completely dry, and it looks as if it had a lot to say.",
          "There's a flowerpot in the middle of the path. “To be watered,” says the label. “On no account to be spoken to.” The plant's bone dry, and it has the look of somebody who's got a great deal to say."],
    question: "What do you do?",
    choices: [{ text: "Water it, and keep quiet.", ok: true, result: "It drinks. It stands up straight. Then it tells you about its sister, for ten minutes, without breathing. You don't say a word. When it's finished, it feels so much better that it gives you a potion." },
      { text: "Say: “You poor thing!”", ok: false, result: "“POOR?” it says. “POOR?!” The label was put there for a reason. It has a very good arm, for a geranium." },
      { text: "Read the label again, aloud.", ok: false, result: "That counts as talking. It has been waiting all year for somebody to start." }] },
  { title: "Wet paint", prop: "ui_read", prize: { shards: 3 },
    text: ["There are two benches. One has a sign: “HAS BEEN PAINTED.” The other: “IS BEING PAINTED.” You're tired, and you can't see any painters.",
      "There are two benches, and each of them has a sign. The first one says “This bench has been painted”. The second one says “This bench is being painted”. You are tired and you want to sit down, but you can't see any painters.",
          "There are two benches, and there's a sign on each. “Has been painted,” says the first. “Is being painted,” says the second. You could do with a sit-down. There's not a painter in sight."],
    question: "Where do you sit?",
    choices: [{ text: "On the one that HAS BEEN painted.", ok: true, result: "It's finished, and it's dry. Between the boards you find three shards, which have been dropped by somebody who also liked grammar." },
      { text: "On the one that IS BEING painted.", ok: false, result: "It is being painted NOW. By a very small, invisible, furious painter. You are green, and you are being hit with a brush." },
      { text: "On the ground, between them.", ok: false, result: "“GROUND: IS BEING PLANTED.” You didn't see that sign. Something pinches you." }] },
  { title: "The bottle", prop: "ui_mistakes", prize: { items: ["scroll"] },
    text: ["Three bottles have been left on a wall. The labels say: “WAS MADE LAST WEEK.” “HAS NOT BEEN TESTED.” “WAS TESTED ON THE PREVIOUS GARDENER.” There isn't a gardener.",
      "Somebody has left three bottles on a wall. The first label says: “It was made last week.” The second says: “It has not been tested yet.” The third says: “It was tested on the last gardener.” You look round, but there isn't a gardener anywhere.",
          "Somebody's left three bottles on a wall. “Made last week,” says one. “Not yet tested,” says the next. “Tested on the last gardener,” says the third. You look round. There doesn't seem to be a gardener."],
    question: "Which one do you open?",
    choices: [{ text: "The one that was made last week.", ok: true, result: "It smells of apples. There's no potion in it at all: somebody has used it to keep a scroll dry. You feel that you've been rewarded for reading." },
      { text: "The one that hasn't been tested.", ok: false, result: "It has now." },
      { text: "The one that was tested on the gardener.", ok: false, result: "There's a hat on the grass behind the wall. Only a hat. It's still smoking. You throw the bottle away, but it's quicker than you are." }] },
  { title: "Lost gloves", npc: "npc_lasky", prize: { shards: 3 },
    text: ["Dobbin Lasky is looking for something under a bush. “My gloves have been stolen!” he says. “They were taken this morning. By somebody with no manners.” He's wearing them.",
      "Dobbin Lasky, the warden, is looking for something under a bush. “My gloves have been stolen!” he says. “They were taken this morning, by somebody with very bad manners.” He is wearing them.",
          "Dobbin Lasky's on his hands and knees, looking under a bush. “My gloves have been stolen!” he says. “They were taken this very morning, by someone with no upbringing whatever.” He's got them on."],
    question: "What do you say?",
    choices: [{ text: "“They've been found. They were on your hands.”", ok: true, result: "He looks. He goes red, and then he laughs until he has to sit down. “Don't let it be written down,” he says, and he gives you three shards, which had been lost inside the left one." },
      { text: "“You're wearing them, you old fool.”", ok: false, result: "It's true, and it needn't have been said like that. He throws one at you. There are still keys in it." },
      { text: "“I'll look for them.” (You look.)", ok: false, result: "You look for an hour, in a rose bed. When you come back, he's found them. You are full of thorns." }] },
];
