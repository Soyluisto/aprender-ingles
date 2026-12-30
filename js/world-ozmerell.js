// Zona 17: The Amber Throat of Ozmerell (sin DOM). El formato está explicado en world-data.js.
// Un texto puede ser una frase o dos versiones: [fácil (A1-B1), completa (B2-C2)]. Las opciones escritas de las charlas también: { easy, full }.

const REEK = {
  name: "Dunstan Reek, smoke farmer", sprite: "npc_reek",
  persona: "The farmer who grows smokeleaf, the plant that calms bees. Stubborn, thin, smells of bonfire. The village needs half of his harvest for tonight's defence and he refuses. Threats make him worse: three captains have threatened him. He can be persuaded with arguments: without a village nobody will buy his leaves, he used to enjoy helping people, and the captain is asking, not ordering. He stopped sharing five years ago because he lent somebody a wheelbarrow and never got it back. He answers exactly what he is asked. If the player offers to look for it, he almost cries.",
};
const MELLIS = {
  name: "Princess Mellis", sprite: "npc_mellis",
  persona: "A young queen bee, as tall as a child, with wax in her ears. She is one of only two princesses who are awake. The last free hive needs a queen and she doesn't want to be one: she is afraid of giving orders and would rather sweep floors. Compliments don't work on her. What persuades her is if the player admits that her fear is reasonable and suggests a council of workers who may say no to her. She remembers a voice that asked everybody to stop thinking and go to sleep, so she and her sister Vesper stopped their ears with wax. She will give the player some.",
};
const HADROW = {
  name: "Linnock Hadrow, bell-ringer", sprite: "npc_hadrow",
  persona: "The bell-ringer of the canyon. The bell hasn't rung for years; he says it is broken. It isn't: a young free hive lives inside it, and he keeps it asleep with smokeleaf so that it won't hear the hum. He wrote the nameless letters to Captain Combe asking for smokeleaf, because he didn't know how to ask her. He saw her lock the lower gate on the night of the resin flood. She saved the village, but two quarrymen were outside. They survived; he knows it and she doesn't. He regrets the letters. If the player is patient and asks why, he tells everything.",
};
const COMBE = { name: "Captain Beatrix Combe", sprite: "npc_combe" };
const DROWSE = { name: "Old Drowse, a bee", sprite: "npc_drowse" };

// ---------------------------------------------------------------- semijefes y boss
export const MARCHPANE = { name: "Goldie Marchpane, the Sticky Baroness", sprite: "boss_marchpane", trait: "fierce" };
export const BRINDLEJAW = { name: "Marshal Brindlejaw", sprite: "boss_brindlejaw", trait: "armoured" };
const OCELLINE = {
  name: "Ocelline, the Borrowed Queen", sprite: "boss_ocelline", hp: 600, atk: 37,
  phases: [{ at: 1, shell: 0.55 }, { at: 0.67, flood: 0.08, text: "“Why not stop fighting?” she sings. It's a lovely idea. Your arms come down by themselves. You remember being tired. You can't remember why you came.", dry: "“Why not stop fighting?” she sings. Her mouth opens and shuts. With the wax in your ears, she looks like a fish. A very large fish, which has just noticed that you aren't listening." }, { at: 0.34 }],
  floodText: "You keep forgetting to defend yourself", stunText: "Far away, high up, a bell is rung. It's one clear note, and it isn't hers. All along the canyon the hives stop humming to listen, and for a moment so does she.",
  rage: { at: 0.34, topics: [], text: "She tears off what is left of the wax. There's no queen inside. There are two great dusty wings with eyes on them, and a voice that has stopped being sweet. “DON'T STOP SINGING TO ME!” she screams. The whole wall begins to hum." },
  finishers: ["stop + -ing / stop to do", "refuse to do", "regret + -ing"],
  mood: { queen: { mellis: { hp: 0.9 }, vesper: { atk: 0.9 } } },
};

const FOES = {
  bee: ["Enthralled Soldier Bee", "soldier_bee", "fierce"], wasp: ["Blade Wasp", "blade_wasp", "fierce"], ant: ["Ant-Folk Raider", "ant_raider", "armoured"], smuggler: ["Stickfinger Smuggler", "amber_smuggler"],
  firebrand: ["Stickfinger Firebrand", "stick_firebrand", "fierce"], golem: ["Amber Golem", "amber_golem", "armoured"], lizard: ["Canyon Lizard", "canyon_lizard"], slime: ["Honey Slime", "honey_slime", "leech"],
  bear: ["Honeyhide Bear", "honeyhide_bear", "tough"], knight: ["Fallen Hive-Knight", "hive_knight", "armoured"],
};
const { bee, wasp, ant, smuggler, firebrand, golem, lizard, slime, bear, knight } = FOES;

export const OZMERELL = {
  name: "The Amber Throat of Ozmerell", dungeon: "desert", level: 30, map: "img/world-ozmerell.png", theme: "desert", start: "veil_gate",
  intro: "A golden canyon where people and bees used to live by an agreement: flowers for honey, a roof for wax. Since the spring all the hives have been humming the same note. They've stopped sleeping. They've stopped resting. And they have begun to attack their neighbours.",
  points: {
    veil_gate: { name: "The Veil Gate", icon: "ui_home", x: 52, y: 88, text: "The way into the canyon. You can borrow a veil here, and gloves, and advice. The veil has holes in it, and so does the advice." },
    combwick: { name: "Combwick", icon: "door", x: 11.8, y: 80.5, daily: true, foes: [bee, ant], text: "A village made of wood and wax. In August the people have to remember to move the candles, and also the chimneys.",
      later: [["harvest", "burn", "A village made of wood and wax. It smells of smoke, and everybody has slept late, and there's a bee asleep on the mayor."]] },
    wax_exchange: { name: "The Wax Exchange", icon: "gold", x: 89.8, y: 81.5, daily: true, foes: [smuggler, golem], text: "Wax, amber and gossip are bought and sold here. The gossip is the most expensive, because it goes off quickly." },
    pollen_shallows: { name: "The Pollen Shallows", icon: "ui_mistakes", x: 68.2, y: 68.4, daily: true, foes: [wasp, slime], text: "A dry river, filled with pollen up to your knees. You can read in it who has gone by. You can also sneeze and lose the page." },
    smoke_terraces: { name: "The Smokeleaf Terraces", icon: "ui_match", x: 15.6, y: 58.6, daily: true, foes: [ant, firebrand], text: "Green steps where they grow the leaf that calms the bees. It calms people as well. The farmer hasn't tried it.",
      later: [["harvest", "burn", "The terraces are black and empty. The farmer is planting again, one small leaf at a time, and talking to them."]] },
    set_quarry: { name: "The Set Quarry", icon: "trap", over: "well", x: 50, y: 58.6, daily: true, foes: [golem, lizard], text: "One night the whole quarry was filled with resin, and the resin has set. Now it's a lake of amber. There are still some spades in it, and a hat." },
    stickfinger_camp: { name: "Stickfinger Camp", icon: "ui_mistakes", x: 87.2, y: 56.6, daily: true, foes: [smuggler, firebrand], text: "The camp of the amber bandits. Everything here is sticky: the tents, the money, the handshakes." },
    queenless_skep: { name: "The Queenless Skep", icon: "ui_talk", x: 13, y: 38, daily: true, foes: [bear, slime], text: "A straw hive as big as a barn, and the last free one in the canyon. The bees here still hum whatever they like. Mostly out of tune.",
      later: [["queen", "mellis", "A straw hive as big as a barn. There's a notice at the door: “COUNCIL ON TUESDAYS. ANYBODY MAY SAY NO.”"], ["queen", "vesper", "A straw hive as big as a barn. There are guards at the door now, in two very straight lines, and you're asked to pay for the road."]] },
    silent_belfry: { name: "The Silent Belfry", icon: "shrine", x: 50, y: 39, daily: true, foes: [lizard, knight], text: "A bell on a pile of stones, for warning the canyon. It hasn't been rung for years. The rope has been taken away.",
      later: [["bell", "confess", "A bell on a pile of stones. There's a new rope, and a bell-ringer with swollen fingers, and he looks happier than anybody you've met this week."]] },
    royal_nursery: { name: "The Royal Nursery", icon: "door", x: 83, y: 38, daily: true, foes: [wasp, bear], text: "Warm golden rooms where the hives bring up their queens. The princesses are asleep in their cells. All of them, since the spring." },
    thousand_doors: { name: "The Wall of a Thousand Doors", icon: "ui_match", x: 14.5, y: 16, daily: true, foes: [bee, knight], text: "Hundreds of hives in one wall of rock. Nobody goes in or out without carrying something. Nobody stops." },
    hollow_comb: { name: "The Hollow Comb", icon: "trap", over: "shrine", x: 52, y: 15, lair: true, text: "The oldest comb in the canyon, between two falls of golden resin. It was empty for a hundred years. It isn't now.",
      later: [["last", "teach", "The oldest comb in the canyon. It's empty, and the wind goes through it and makes a different note every time."], ["last", "break", "The oldest comb in the canyon. It's broken from top to bottom, and it is silent, and the resin has begun to run again."]] },
    sticky_cross: { name: "The Sticky Crossroads", x: 49.5, y: 73.5, fork: true, text: "The ground is so sticky that you can see where everybody has stopped to think. There are a great many boots here, without people." },
  },
  // Caminos: [de, a, puntos pequeños entre medias, trazado en píxeles del mapa de 384x512].
  roads: [
    ["veil_gate", "sticky_cross", 0], ["veil_gate", "wax_exchange", 1, [[276, 438]]], ["sticky_cross", "combwick", 1, [[118, 398]]], ["sticky_cross", "pollen_shallows", 0], ["sticky_cross", "set_quarry", 0], ["combwick", "smoke_terraces", 0], ["pollen_shallows", "wax_exchange", 0],
    ["pollen_shallows", "stickfinger_camp", 0], ["set_quarry", "smoke_terraces", 1, [[128, 318]]], ["smoke_terraces", "queenless_skep", 0], ["stickfinger_camp", "royal_nursery", 0], ["set_quarry", "silent_belfry", 1], ["queenless_skep", "silent_belfry", 1, [[122, 212]]],
    ["silent_belfry", "royal_nursery", 1, [[256, 212]]], ["pollen_shallows", "royal_nursery", 1, [[266, 266]]], ["queenless_skep", "thousand_doors", 1, [[92, 138]]], ["thousand_doors", "hollow_comb", 1, [[132, 128]]], ["silent_belfry", "hollow_comb", 1, [[212, 137]]],
  ],
  quests: ["m17_1", "m17_2", "m17_3", "m17_4", "m17_5"],
  elites: [
    { ...MARCHPANE, at: "stickfinger_camp", text: "A lady is having tea in front of the largest tent, with her gloves on. “Goldie Marchpane,” she says. “Baroness. Self-made.” Her sword is lying on the cake. Everything on this table was somebody else's, including the table. “You were going to stop to chat,” she says, “or you were going to stop breathing. I do so enjoy a gerund.” You can lift your hat and walk on. Or you can sit down without being asked." },
    { ...BRINDLEJAW, at: "thousand_doors", text: "The marching stops. A wasp as tall as a door is looking at you from inside a suit of armour. Marshal Brindlejaw isn't under anybody's spell. He came because he heard that there were soldiers here who never refused to march. “My own used to sleep,” he says with disgust. “They used to WRITE HOME.” You can say that you were only passing. Or you can refuse to march." },
  ],
  lair: { at: "hollow_comb", after: "m17_4", foe: OCELLINE, power: 1.44, go: "Go into the Hollow Comb",
    pending: "All the hives in the canyon are still working for",
    text: "It's dark, and it's warm, and the walls are humming. In the middle of the comb sits a queen. She's as large as a chapel, and she's made of wax, and a thousand bees are putting honey into her mouth. She looks at you with great kindness. “You must be so tired,” she says. “Do stop. Everybody does, in the end.”",
    warning: "This fight is much harder than anything else in Ozmerell, and almost nobody wins the first time. If you fall, you wake up in Vell.",
    prep: {
      wing: { effect: "shell", at: "set_quarry", yes: "You've seen what is inside the wax. You know where the wings are folded, and that's where you'll hit it.", no: "She is all wax: blows sink into her and the wax closes again. In the Set Quarry there's something in the amber that would tell you what is underneath.", again: "Look into the amber again", text: "The block of amber is still there. You clean it with your sleeve and hold up your lamp behind it.", won: "Two wings, folded, just under the shoulders. That isn't a bee. That was never a bee.", lost: "You see a face in the amber, and you jump. It's yours." },
      wax: { effect: "flood", at: "royal_nursery", yes: "You have the wax from the nursery in your pocket. When she starts singing, you'll stop your ears.", no: "Her voice makes people stop fighting. In the Royal Nursery there are two princesses who heard it and didn't fall asleep.", again: "Ask for the wax again", text: "The cells are warm and quiet. There's a little yellow wax left on the floor, from those who didn't want to listen. You have to roll it in the right way.", won: "It fits. The whole world goes soft and far away, and you can hear only your own heart, which is being very sensible.", lost: "You put it in your nose. It was a long day." },
      bell: { effect: "stun", when: ["bell", "confess"], yes: "The bell of the canyon has a rope again. When she gets angry Linnock Hadrow will ring it, and she will lose a blow.", no: "The bell can't be rung, so there isn't one note in the whole canyon that isn't hers." },
      queen: { when: ["queen", "mellis"], yes: "Queen Mellis's hive has come with you. They took a vote. They're carrying away the honey that feeds her, and she is weaker.", no: "Queen Vesper has sent twelve guards with you, in armour. She'd have liked a thank-you letter. Every blow hurts less." },
    },
    end: { save: "last", npc: { name: "Ocelline", sprite: "boss_ocelline" },
      text: [`The wax lies about in pieces. What's left is thin and grey and dusty, and its wings are shaking.

“I didn't force them,” she says. Her own voice is very small. “I ASKED. I asked everybody to stop, and nobody refused. If nobody refuses, it isn't slavery. Is it?”

You ask if she ever stopped to listen.

“I was born in here,” she says. “By myself. It was empty. You don't know how quiet it is, an empty comb. Then one day, a long way off, I heard a queen singing, and a thousand voices answered. I practised for years.” She looks at the wall. “I can't make honey. I can't make wax. I can only remember a song and sing it back.”

Behind her, on a thread, hangs the note. You can see it: a drop of amber, trembling. All the hives are listening to it. If you hit it, it will stop.`,
      `Big pieces of wax are lying everywhere. The thing that was inside is thin and grey and covered in dust, and its wings keep moving.

“I never forced any of them,” she says. Her voice is very small now. “I only asked. I suggested that they might like to stop, and none of them said no. It isn't slavery if nobody says no. Is it?”

You ask her if she ever stopped to think whether they could say no.

“I was born here,” she says. “I was alone. You can't imagine how quiet an empty comb is. Then one evening I heard a queen, very far away, and a thousand voices singing to her. I think that I practised for years.” She looks away. “I never learned to make anything. I can only remember a tune and sing it back.”

Something is hanging behind her on a thread. After a moment you understand that it is the note itself: a small drop of amber that is shaking. All the hives in the canyon are listening to it. One blow would break it.`,
          `There's wax lying about in lumps. What was underneath is thin and grey and covered in dust, and its wings won't keep still.

“I never forced a single one of them,” she says. The voice that's left is a very small one. “I asked. I suggested to them that they might like to stop, and none of them refused. You can't call it slavery if nobody's refused. Can you?”

Had she ever stopped to ask, you say, whether they could?

“I was hatched here,” she says. “There was only me. You can't imagine how quiet it is, an empty comb. And then one evening I heard a queen, miles off, and a thousand voices singing back to her. I must have spent years practising.” She looks away. “I've never learned to make anything. I can remember a tune, that's all, and I can give it back.”

There's something hanging behind her on a thread. It takes you a moment to see that it's the note itself: a bead of amber, trembling. Every hive in the canyon's got an ear to it. One tap would do it.`],
      question: "What do you do?",
      choices: [
        { id: "teach", text: "Teach the hives to stop obeying it, little by little.", result: "It takes all summer. Each evening she sings the note a bit more softly, and each evening a few more bees forget to listen. The first one to stop is a very old one: she stops in the middle of the air, looks round, and goes to sit on a flower. Nobody has ever sat like that. By September there are a thousand hives and a thousand tunes. They all visit her on Sundays. It's dreadful. It's the worst noise in the world. She asks them to go on.", gift: { shards: 13, items: ["amulet"] } },
        { id: "break", text: "Break the note with one blow.", result: "It breaks like an egg. For one second the whole canyon is silent. Then a million bees remember, all together, that they are tired, and hungry, and FURIOUS. It lasts for a day and a night. In Combwick they sit under their tables. In the morning the ground is covered with wings, and the hives are free. When you look for her, there's only some grey dust on the floor, and it's quiet. It's as quiet as an empty comb.", gift: { shards: 22 } },
      ] },
  },
};

export const OZMERELL_QUESTS = {
  m17_1: {
    code: "M17-1", bestAt: 6, title: "Three Waves at Combwick", kind: "Defence", minutes: 15,
    about: "Three swarms are flying towards a village made of wax, and the neighbours would rather argue.",
    intro: [`Hunter,

The scouts of Ozmerell have counted three swarms of bees. Each bee is as big as a dog. They're flying towards the village of Combwick, and they'll be there before the morning.

Captain Beatrix Combe is in charge of the defence. She has nine people, forty veils and a good plan. The plan needs smoke. Smoke makes bees sleepy. But the only farmer who grows smokeleaf refuses to share it.

I'd like you to help her. Fight if you have to. But first try talking to people. Try persuading them. Threatening them has been tried.

And there's something else that worries me. These bees used to be friendly. They used to stop to say hello. Try to find out why they've stopped.`,
      `Hunter,

In the canyon of Ozmerell people have seen three swarms, three huge groups of bees, and all of them are flying towards Combwick, a village made of wax. These bees are as big as dogs. They will arrive before morning.

Captain Beatrix Combe is defending the village. She has nine people, forty veils to cover their faces and a good plan. The plan needs smoke, because smoke makes bees sleepy. Only one farmer grows smokeleaf, the plant that makes that smoke, and he refuses to give it to her.

Please help her. You may have to fight, but try to talk first. I hear that people have already tried shouting at him.

One thing worries me. Those bees were always good neighbours. They used to stop and say hello. I would like to know why they have stopped stopping.`,
          `Hunter,

Their scouts have counted three swarms, out in the Ozmerell canyon, and they're all making for Combwick. We're talking about bees the size of a spaniel. They're expected before dawn.

Captain Beatrix Combe has been put in charge. She's got nine people, forty veils and a perfectly sound plan, and what the plan depends on is smoke, which makes a bee drowsy. There's just the one farmer who grows smokeleaf, and he's refusing to part with it.

I'd be grateful if you'd lend her a hand. You may well end up fighting. Do try talking first, though. I'm told that they've already tried shouting at him.

There's another thing that I can't stop thinking about. Those bees always used to be such good neighbours. They'd stop to pass the time of day. I should very much like to know why they've stopped stopping.`],
    steps: [
      { type: "read", at: "veil_gate", title: "The captain's orders", npc: COMBE, go: "Get your orders from Captain Combe at the Veil Gate",
        text: [`Captain Combe talks quickly. She's checking forty veils for holes, and she finds forty.

“Three things,” she says. “One: when they come, STOP MOVING. They follow anything that moves.
Two: on your way, STOP TO LOOK at the pollen. It keeps footprints. I want to know how they fly.
Three: TRY TALKING to Reek. I've tried to talk to him, but my voice goes up.”

The horn sounds. The first ones are already in the Shallows.

“What did I say?” she shouts after you. You're running.`,
        `Captain Combe is checking forty veils for holes, and she has found forty so far. She doesn't stop working for you.

“Three things,” she says. “First, when they attack you, stop moving, because they follow movement. Second, stop to look at the pollen on your way. The bees leave marks in that yellow dust, and I want to know how they are flying. Third, try talking to Reek, the farmer. I tried, but I couldn't stop shouting.”

A horn sounds from the dry river full of pollen. The first swarm has arrived already.

“So what did I tell you?” she shouts behind you, because you are already running.`,
          `Captain Combe's going through forty veils, looking for holes, and she's found forty so far. She doesn't slow down for you.

“Three things,” she says. “First, when they come at you, stop moving. It's movement they go for. Second, stop to have a look at the pollen on your way through; it takes a print, and I'd like to know what sort of order they're flying in. Third, you might try talking to Reek. I did try to talk to him. I couldn't keep my voice down.”

A horn goes, from the direction of the Shallows. The first of them have got there already.

“So what did I tell you?” she bawls after you, because by now you're running.`],
        question: "What must you do in the Shallows?",
        choices: [
          { text: "Stop to look at the pollen, and stop moving if they come.", ok: true, result: "“Stop TO look” is: stand still, in order to look. “Stop movING” is: don't move any more. One small word, and it's the difference between a report and a funeral. “GOOD!” shouts the captain, a long way behind you. The pollen comes up to your knees. Something is buzzing." },
          { text: "Stop looking at the pollen, and move.", ok: false, result: "It's exactly the opposite! “Stop TO look” = stand still so that you can look. “Stop movING” = don't move any more. If you change them round, you'll be running, with your eyes shut, in front of a bee. You repeat it to yourself as you run. The pollen comes up to your knees. Something is buzzing." },
          { text: "Talk to the bees.", ok: false, result: "It's REEK that you should try talking to! In the Shallows: “stop TO look” at the pollen, and “stop movING” if they come. You repeat it to yourself as you run. The pollen comes up to your knees. Something is buzzing." },
        ] },
      { type: "fight", at: "pollen_shallows", foes: [wasp], go: "Hold back the first wave at the Pollen Shallows", text: "You stop moving. The swarm goes over your head like a black river, and it doesn't see you. You're just thinking how well it's going when you remember that you've got a nose. You try not to sneeze. You try holding your breath. You sneeze. The bees fly on; bees have orders. But a wasp has been following them for the leftovers, and it has got knives instead of legs, and nobody gives it orders at all.", won: "It crawls away, leaving a line in the pollen. You stop to look, as you were told. The marks of the bees are strange. They fly in perfect rows, like soldiers, and all along the rows there are small round holes. That's where they've fallen, one after another, out of the air. They weren't hurt. They were tired. Nobody had let them stop." },
      { type: "talk", at: "smoke_terraces", npc: REEK, go: "Persuade the farmer at the Smokeleaf Terraces",
        scene: "On green terraces at night. The village needs half of the smokeleaf harvest to defend itself, and the farmer Dunstan Reek refuses. He's stubborn, and threats make him worse. The player has to persuade him with arguments and kindness.",
        open: ["A thin man is sitting on a sack with his arms crossed. “If you've come to threaten me,” he says, “there's a queue.”",
          "A thin man is sitting on a sack with his arms crossed. “If you have come to threaten me,” he says, “you must wait for your turn.”",
          "There's a thin man sitting on a sack with his arms folded. “If it's threatening you've come for,” he says, “you'll have to wait your turn.”"],
        goals: [
          { id: "calm", text: "Tell him that you haven't come to threaten him", rule: "The player has made clear that they come to ask, not to threaten." },
          { id: "why", text: "Ask why he stopped sharing", rule: "The player has asked why he refuses or why he stopped sharing or helping." },
          { id: "lend", text: "Persuade him to lend half of the harvest", rule: "The player has given an argument or offer to convince him to share." },
        ],
        script: [
          { say: ["He's looking at your sword.", "He is looking at your sword.",
          "His eye is resting on your sword."], options: {
            easy: [
              { text: "“I don't want to fight. I'd like to ask you something.”", ok: true, why: "“I'd like to ask”: “would like” + to + verb. He uncrosses one arm." },
              { text: "“I don't want fight. I'd like to ask you something.”", ok: false, why: "“Want TO fight.”" },
              { text: "“I don't want to fight. I'd like asking you something.”", ok: false, why: "“Would like TO ASK.”" }],
            mid: [
              { text: "“I don't want to fight. I'd like to ask you something.”", ok: true, why: "“I'd like to” is a polite way to ask for a conversation." },
              { text: "“I don't want fight. I'd like to ask you something.”", ok: false, why: "After “want” we use “to”." },
              { text: "“I don't want to fight. I'd like asking you something.”", ok: false, why: "After “I'd like” we use “to” + verb." }],
            full: [
              { text: "“I wouldn't dream of threatening you. I gather it's been tried.”", ok: true, why: "“Dream OF + -ing.” “I gather”: so I've heard. He uncrosses one arm." },
              { text: "“I wouldn't dream to threaten you. I gather it's been tried.”", ok: false, why: "“Dream OF threatenING.”" },
              { text: "“I wouldn't dream of threatening you. I gather it's been tried to.”", ok: false, why: "“It's been tried”, and stop." }] } },
          { say: ["“Hm,” says Reek. “The last one said that he'd burn my hat. I don't regret saying no.”", "“Hm,” says Reek. “The last one wanted to burn my hat. I don't regret saying no. I would do it again.”",
          "“Hm,” says Reek. “The last one offered to set fire to my hat. I don't regret refusing. I'd do it again.”"], options: {
            easy: [
              { text: "“You used to help people. Why did you stop sharing?”", ok: true, why: "“Stop + -ing”: not do it any more. And “used to”: in the past, but not now." },
              { text: "“You used to help people. Why did you stop to share?”", ok: false, why: "“Stop TO share” = stand still in order to share. You mean “stop sharING”." },
              { text: "“You used to helping people. Why did you stop sharing?”", ok: false, why: "“Used to HELP.”" }],
            mid: [
              { text: "“You used to help people. Why did you stop sharing?”", ok: true, why: "“Stop + -ing”: not do something any more." },
              { text: "“You used to help people. Why did you stop to share?”", ok: false, why: "“Stop to share” means to stop in order to share. That is the opposite." },
              { text: "“You used to helping people. Why did you stop sharing?”", ok: false, why: "After “used to” we use the basic verb." }],
            full: [
              { text: "“They say you never used to mind sharing. What put you off?”", ok: true, why: "“Mind + -ing.” “Put somebody off”: make them stop liking something." },
              { text: "“They say you never used to mind to share. What put you off?”", ok: false, why: "“Mind sharING.”" },
              { text: "“They say you were never used to mind sharing. What put you off?”", ok: false, why: "“You never USED TO mind”: a past habit. “Be used to” is another thing." }] } },
          { say: ["A long silence. “I lent somebody a wheelbarrow,” says Reek. “Five years ago. I remember lending it. I remember the wheel. It never came back.” His lip is trembling.", "Reek is silent for a long time. “It was a wheelbarrow,” he says, a small cart with one wheel. “Five years ago. I remember lending it to somebody. I remember the noise that the wheel made. And it never came back.” His chin is shaking.",
          "There's a long pause. “It was a wheelbarrow,” says Reek. “It'd be five years ago. I can remember lending it. I can remember the squeak. And it never came home.” There's something wrong with his chin."], options: {
            easy: [
              { text: "“If you lend us half, I promise to look for it.”", ok: true, why: "“Promise TO look.” He stands up." },
              { text: "“If you lend us half, I promise looking for it.”", ok: false, why: "“Promise TO do something.”" },
              { text: "“If you will lend us half, I promise to look for it.”", ok: false, why: "After “if”, the present: “If you LEND us half”." }],
            mid: [
              { text: "“If you lend us half, I promise to look for it.”", ok: true, why: "First conditional: “if” + present, and then a promise." },
              { text: "“If you will lend us half, I promise looking for it.”", ok: false, why: "After “promise” we use “to” + verb." },
              { text: "“If you borrow us half, I promise to look for it.”", ok: false, why: "You “lend” something to somebody. “Borrow” is to take it." }],
            full: [
              { text: "“Could I talk you into lending us half, if I swore to track it down?”", ok: true, why: "“Talk somebody INTO + -ing”: persuade them. And “swear TO do”." },
              { text: "“Could I talk you to lend us half, if I swore to track it down?”", ok: false, why: "“Talk you INTO lendING.”" },
              { text: "“Could I talk you into lending us half, if I swore tracking it down?”", ok: false, why: "“Swear TO track it down.”" }] } },
        ],
        end: ["Reek is already loading sacks. “I'd have given it to her at the start,” he says, “if she'd stopped to ask me how I was. Nobody stops. It's all want, want, want.” He throws you the last sack. “It's green,” he adds. “It squeaks on the left.” When you come into Combwick with the smokeleaf, the captain is directing the defence from behind something on its side in the road. It's green. It has one wheel.",
          "Reek is already throwing sacks to you. “The captain could have had it from the start,” he says, “if she had stopped to ask how I was. Nobody ever does. They only say give me, give me.” He gives you the last sack. “The wheelbarrow is green,” he adds. “It makes a noise on the left side.” When you arrive in the village with the sacks, the captain is fighting behind a wall of old things. In the middle of it there is something green with one wheel.",
          "Reek's already slinging sacks. “She could have had it from the first,” he says, “if she'd just stopped to ask after me. No one ever does. It's gimme, gimme, gimme.” He tosses you the last of them. “It's green,” he adds. “It's got a squeak on the left.” When you get into Combwick with your load, the captain's conducting the defence from behind a barricade. There's something in the middle of it that's green. It's got the one wheel."],
        fail: "“That's what the last one said,” says Reek, and he folds his arms again. He isn't enjoying this either. Try reasoning with him. Try being kind." },
      { type: "read", at: "combwick", title: "The one who stopped", npc: { name: "A tired drone", sprite: "npc_drowse" }, go: "Hold the second wave in Combwick",
        text: [`The second wave comes at three. Smoke, shouting, wings. Then it's quiet for a moment.

One of the bees has fallen on the steps of the bakery. The smoke has reached him. His eyes, which were like glass, move, and he sees you.

“She won't let us stop,” he says. “I haven't stopped working since April. I don't remember eating. I try to stop, and the song says: ‘Why stop?’, and I can't think of an answer.”

“Who?” you ask. “WHO won't let you stop?”

But his eyes are turning to glass again. His wings begin to beat. He is trying to hold on to the step.`,
        `They attack again at three in the morning. There is smoke, shouting and a great noise of wings, and then it is quiet.

One bee has fallen on the steps of the bakery. He has breathed a lot of smoke. Before, his eyes looked like glass, but now something is moving in them, and he is looking at you.

“She doesn't let us stop,” he says. “I haven't stopped since April. I don't remember eating. I try, you know. I think, ‘I will stop now’, and then there is the song, and it says, ‘Why stop?’ And I can never think of a reason.”

You ask him who “she” is.

But his eyes are turning to glass again. His wings have started to move without his permission. He is holding on to the step with all six legs.`,
          `They come again at three. There's smoke, and yelling, and a great roar of wings, and after that there's a lull.

One of them has come down on the bakery steps. He must have caught a good lungful of the smoke. His eyes have been like glass; now something moves in them, and it seems to be looking at you.

“She won't let us stop,” he says. “I've not stopped since April. I can't remember eating. I do try, you know. I think, I'll stop, and then there's the song, and it says, ‘Why stop?’ And I never can think of a reason.”

Who won't, you ask him. Who is it?

But the glass is coming back. His wings have started up again without him. He's got hold of the step with all six feet.`],
        question: "What have you learned?",
        choices: [
          { text: "They aren't attacking because they want to. Somebody is making them.", ok: true, result: "“She won't LET us stop.” So there's a “she”, and there's a song. And smoke doesn't only put them to sleep: for a minute it lets them wake up. You tell the captain. She looks at the dark sky, and at the sacks. “That makes it worse,” she says. “I'd got used to hating them.”" },
          { text: "They're angry with the village.", ok: false, result: "He was holding on to the step so as NOT to attack you! “She won't LET us stop.” There's a “she”, and there's a song, and for one minute the smoke woke him up. You tell the captain. She looks at the dark sky, and at the sacks. “That makes it worse,” she says. “I'd got used to hating them.”" },
          { text: "They're hungry.", ok: false, result: "He is, poor thing, but he hasn't been allowed to notice! “She won't LET us stop.” There's a “she”, and there's a song, and for one minute the smoke woke him up. You tell the captain. She looks at the dark sky, and at the sacks. “That makes it worse,” she says. “I'd got used to hating them.”" },
        ] },
      { type: "choose", at: "combwick", save: "harvest", go: "Decide how to meet the third wave", npc: COMBE,
        text: [`The third wave is the biggest. It fills the whole canyon, from one wall to the other.

“We can burn ALL of it,” says the captain. “Everything Reek has got, and the plants as well. The whole swarm will go to sleep, and nobody will be hurt. But there won't be a leaf left in the canyon. It takes a year to grow.”

Reek says nothing. He's sitting in his wheelbarrow.

“Or we stop here, and we fight,” she says. “With swords. We'd win, I think. We'd keep the harvest.” She looks at the bakery steps. He's still there, holding on. “They won't feel it,” she says. “Probably.”`,
        `The third swarm is the biggest. It fills the canyon from one side to the other.

“We could burn everything,” says the captain. “All of Reek's smokeleaf, and also the plants that are still growing. All the bees would fall asleep, and nobody would get hurt. But there would be no leaves left anywhere, and they need a year to grow.”

Reek says nothing. He is sitting in his wheelbarrow with his knees up.

“Or we can fight,” she says. “I think that we would win, and we would still have the plants.” She looks at the steps of the bakery, where the bee is still holding on. “I don't think that they would feel it,” she says. “Not much.”`,
          `The third wave's the largest. It's got the canyon filled from wall to wall.

“We could burn the lot,” says the captain. “I mean Reek's stock, and what's still in the ground as well. That'd put the whole swarm out, and there'd be nobody hurt on either side. Only there'd not be a leaf left from here to the sea. It's a year in the growing.”

Reek doesn't say anything. He's sitting in his wheelbarrow with his knees up.

“Or else we stop here and fight it out,” she says. “I think that we'd win. We'd still have a harvest.” Her eyes go to the bakery steps. He's there yet, hanging on. “I don't suppose they'd feel it,” she says. “Much.”`],
        question: "What do you do?",
        choices: [
          { id: "burn", text: "Burn it all, and let them sleep.", result: "It's Reek who lights it. The smoke rolls down the canyon like a blanket, and it begins to rain bees, very gently. They sleep on the roofs, on the steps, on the mayor. Some of them are smiling. When they wake up, at noon, the song will find them again, and they'll have to go. But they've slept. The one on the bakery steps has let go at last. He's snoring.", gift: { shards: 6 } },
          { id: "fight", text: "Fight, and save the harvest.", result: "You fight until the sun comes up. You win. In the morning the people of Combwick sweep the streets, and they don't talk much. Reek has got his sacks, and his barrow, and a medal. He puts the medal in the barrow. There's nobody on the bakery steps. There's only a row of six little marks in the wax, where somebody was trying to hold on.", gift: { shards: 10 } },
        ] },
    ],
    epilogueOn: "harvest",
    epilogue: { burn: "Combwick is still standing, although it has melted a little on the left. The whole village is helping Dunstan Reek to plant again. He has stopped complaining. He says that he can't remember stopping.", fight: "Combwick is still standing. There's plenty of smokeleaf, and there's a clean street. At night the baker sits on his steps with a lamp, and he can't say what he's waiting for." },
    reward: { xp: 235, shards: 9, items: ["potion", "scroll"], piece: "ozme_pauldrons", best: ["aegis"] },
  },

  m17_2: {
    code: "M17-2", bestAt: 6, title: "A Crown Nobody Wants", kind: "A search", minutes: 15,
    about: "The last free hive needs a queen. You can't carry one home in a bag: she has to agree to come.",
    intro: [`Hunter,

In the canyon of Ozmerell all the hives have begun to hum the same note, except one. It lives in an old straw basket, as big as a barn. The bees there still hum what they like.

But their queen is very old, and she's dying. Without a queen, a hive doesn't live until the winter.

New queens are brought up in the Royal Nursery. You'll have to go there and find one who's willing to come. I say “willing” because you can't force a queen. You can invite her. You can try to convince her. She may refuse to listen.

Think about what you'd say. “You'll be rich and important” works with some people. It's usually the wrong people.`,
      `Hunter,

All the hives in Ozmerell are singing the same note, except one. It is an old straw hive as big as a barn, and its bees still sing whatever they like.

The problem is that their queen is very old and dying. A hive without a queen will not live through the winter.

Young queens grow up in the Royal Nursery, so you must go there and find one who wants to come. I say “wants” on purpose. You can't force her. You can ask her and try to convince her, and she is free to tell you to go away.

Think about how you will say it. Some people can be convinced if you tell them how rich and important they will be. In my experience, they are usually the wrong people.`,
          `Hunter,

There isn't a hive in Ozmerell that's not humming the one note, with a single exception. That's in an old straw skep about the size of a barn. They still hum whatever they happen to feel like.

The trouble is that their queen's very old, and she's sinking. A hive without a queen won't see the winter.

New ones are brought up in the Royal Nursery, so you'd have to go there and find one who's prepared to come. I'm choosing my words. You can't make her. You can ask, you can try talking her into it, and she's quite at liberty to tell you to go away.

I'd give some thought to how you mean to put it. There are people who can be won over by being told how rich and important they'll be. In my experience they're generally the ones that you don't want.`],
    steps: [
      { type: "read", at: "queenless_skep", title: "What the hive needs", npc: DROWSE, go: "Speak to Old Drowse at the Queenless Skep",
        text: [`Old Drowse is a grey bee with a stick. She speaks for the hive, because she's the only one who can still finish a sentence without falling asleep.

“We don't need a STRONG queen,” she says. “Everybody thinks so. The one in the big comb is strong, whoever she is, and look at them! They've stopped singing.

“We need somebody who'll listen. We'd like to be able to say no to her. We enjoy saying no.

“Take some royal jelly for her,” says Drowse. “It's a present. You can't visit a princess with empty hands. We HAD some. The bandits stole it.”`,
        `Old Drowse, an old bee, is completely grey and walks with a stick. She speaks for the hive, because she is the last one who can finish a sentence without falling asleep.

“Everybody will tell you that we want a strong queen,” she says. “We don't. The one in the big comb is strong, and look what has happened: the bees have stopped singing their own songs.

“We want a queen who listens. We want to be able to say no to her. We really enjoy saying no.

“You must take her some royal jelly,” says Drowse, the special food of queens. “You can't visit a princess with empty hands. We had a jar, but the bandits took it.”`,
          `Old Drowse is grey all over, and she's got a stick. She does the talking for the hive, on the grounds that she's the last of them who can reach the end of a sentence without nodding off.

“Everyone will tell you that we want a strong one,” she says. “We don't. Whoever that is in the big comb, she's strong, and look where it's got them! They've given up singing.

“What we'd like is someone who'll listen. We should want to be able to say no to her. We're rather fond of saying no.

“You'll need to take her some royal jelly,” says Drowse. “One doesn't go calling on a princess empty-handed. We did have a jar. It was those bandits.”`],
        question: "What kind of queen are they looking for?",
        choices: [
          { text: "One who lets them say no.", ok: true, result: "“You've stopped to listen,” says Drowse. “Most people only stop to talk.” She pats you with a foot. “The jelly's in the camp by the resin river,” she says. “In a blue jar. Don't let them persuade you to buy it. It's ours.” She has fallen asleep before the end of the word." },
          { text: "One who's strong and gives orders.", ok: false, result: "“We don't need a STRONG queen! Everybody thinks so!” She hits you on the knee with her stick, quite gently. They want one who LISTENS, and who can be told no. “The jelly's in the camp by the resin river,” she says. “In a blue jar.” She has fallen asleep before the end of the word." },
          { text: "One who makes a lot of honey.", ok: false, result: "Queens don't make honey, and Drowse explains to you what they do do, for some time. What they want is one who LISTENS, and who can be told no. “The jelly's in the camp by the resin river,” she says. “In a blue jar.” She has fallen asleep before the end of the word." },
        ] },
      { type: "fight", at: "stickfinger_camp", foes: [smuggler], go: "Get back the royal jelly from Stickfinger Camp", text: "The blue jar is on a table, between a gold tooth and somebody's front door. A man in a pink scarf is guarding it. “We don't sell to people who can't afford to buy,” he says. You say that it was stolen. “We prefer ‘collected’,” he says. You suggest giving it back. He considers it. “I did stop stealing once,” he says. “It was a Sunday. I didn't enjoy it.” He takes out a curved sword, and a slightly sticky smile.", won: "He sits down in his own glue. “Take it,” he says. “Honestly, it keeps me awake at night. It HUMS.” It does. You hold the jar to your ear. It isn't the note that all the others sing. It's a very small, cross, wandering tune, like somebody sweeping a floor." },
      { type: "read", at: "pollen_shallows", title: "Two signatures", prop: "ui_read", go: "Go up to the nursery by the Pollen Shallows",
        text: [`Halfway across the Shallows there are two letters in the pollen, drying in the sun. They are written on petals, and they're addressed to nobody.

ONE: “I look forward to ruling. I've always dreamed of ruling. I will not stop until every flower in this canyon has learned to bow. VESPER.”

TWO: “I keep thinking about it. If I said something wrong, nobody would dare to tell me. I'd rather sweep floors than give orders. I can't stop worrying. MELLIS.”

So there are two princesses awake up there. Both of them have thrown away what they wrote. You wonder which of them has thought about it more.`,
        `In the middle of the pollen you find two petals with writing on them. It looks as if somebody threw them away.

“I can't wait to rule,” says one. “I have dreamed of nothing else. I will not stop until every flower in this canyon has learned to bow. Vesper.”

“I can't stop thinking about it,” says the other. “What if I make a mistake? Nobody would dare to tell me. I would honestly prefer to clean floors than to give orders. Mellis.”

So two princesses are awake up there. Each one has written what she feels and thrown it out of the window. Which one has thought about it more?`,
          `About halfway over, there are two petals lying on the pollen with their edges curling. There's writing on them. They don't seem to have been meant for anyone.

“I'm so looking forward to ruling,” says one. “I've dreamed of nothing else. I don't intend to stop until there isn't a flower in this canyon that hasn't learned to bow. Vesper.”

“I can't stop going over it,” the other says. “Suppose I got something wrong. Nobody'd dare to tell me. I'd sooner sweep floors than give orders, I honestly would. Mellis.”

There are two of them awake up there, then. They've each of them written it down, and they've each thrown it out of the window. You find yourself wondering which of the two has given the matter more thought.`],
        question: "Which one is the hive looking for, do you think?",
        choices: [
          { text: "Mellis. She's already worrying about not being told the truth.", ok: true, result: "“Nobody would dare to tell me.” She doesn't have the crown yet, and she's already looking for somebody to say no to her. It's just that she doesn't want it at all. This isn't going to be an invitation. It's going to be a negotiation. You put both petals in your pocket." },
          { text: "Vesper. She really wants the job.", ok: false, result: "“…until every flower has learned to BOW.” Remember Drowse: “We enjoy saying no.” It's Mellis who's thinking about them: “Nobody would dare to tell me.” It's just that she doesn't want it at all. It's going to be a negotiation. You put both petals in your pocket." },
          { text: "Neither. They don't sound ready.", ok: false, result: "Nobody ever is! But look: “Nobody would dare to tell me.” Mellis hasn't got the crown yet, and she's already looking for somebody to say no to her. That's just what Drowse asked for. It's going to be a negotiation. You put both petals in your pocket." },
        ] },
      { type: "talk", at: "royal_nursery", npc: MELLIS, go: "Speak to Princess Mellis in the Royal Nursery",
        scene: "In the warm golden rooms where young queen bees are brought up. All the princesses are asleep except two. Mellis is sweeping the floor. She doesn't want to be a queen, because she's afraid of giving orders. The player has to persuade her without flattery.",
        open: ["All the cells are full of sleeping princesses. One of the princesses is sweeping the corridor. She has yellow wax in her ears. “Mind the wet bit,” she says.",
          "In every room there is a princess, sleeping. There is also one in the corridor with a broom, and she has yellow wax in her ears. “Careful,” she says, “the floor is wet there.”",
          "In every one of the cells there's a princess, asleep. There's also one in the corridor, with a broom. There's yellow wax in her ears. “Mind out,” she says, “that bit's wet.”"],
        goals: [
          { id: "ears", text: "Ask about the wax in her ears", rule: "The player has asked why she has wax in her ears or why the others are asleep." },
          { id: "fear", text: "Say that it's reasonable to be afraid", rule: "The player has acknowledged her fear as reasonable instead of flattering her." },
          { id: "council", text: "Suggest that the hive could say no to her", rule: "The player has suggested a council or that others can disagree with her." },
        ],
        script: [
          { say: ["She goes on sweeping. She takes one of the plugs out, to be polite.", "She doesn't stop sweeping, but she politely takes the wax out of one ear.",
          "The broom doesn't stop. She does take one of the plugs out, for politeness' sake."], options: {
            easy: [
              { text: "“Why do you keep wax in your ears?”", ok: true, why: "A good question. And very practical." },
              { text: "“Why do you keep putting your ears in wax?”", ok: false, why: "“Keep + -ing” is “do again and again”, and it's the wax that goes in the ears! “Why do you keep wax in your ears?”" },
              { text: "“Why you keep wax in your ears?”", ok: false, why: "“Why DO you keep…?”" }],
            mid: [
              { text: "“Why do you keep wax in your ears?”", ok: true, why: "“Keep” + thing + place: it stays there." },
              { text: "“Why do you keep wax on your ears?”", ok: false, why: "Wax goes “in” your ears." },
              { text: "“Why you keep wax in your ears?”", ok: false, why: "A question needs “do”." }],
            full: [
              { text: "“Is that to keep from hearing something?”", ok: true, why: "“Keep from + -ing”: avoid. You've guessed." },
              { text: "“Is that to keep from to hear something?”", ok: false, why: "After a preposition, -ing: “keep from hearING”." },
              { text: "“Is that to keep hearing something?”", ok: false, why: "That's the opposite: go on hearing it. “Keep FROM hearing.”" }] } },
          { say: ["“There was a voice,” she says. “It suggested sleeping. It was so kind. Everybody lay down. Vesper and I stopped our ears. I don't trust anybody who wants me to stop thinking.”", "“There was a voice,” she says. “It suggested that we should lie down for a while. It was the kindest voice that you ever heard. And all the others did it. Vesper and I put wax in our ears. I don't trust anybody who wants me to stop thinking.”",
          "“There was this voice,” she says. “It suggested having a little lie-down. You never heard anything so kind. And they all did. Vesper and I put wax in. I'm wary of anyone who'd like me to stop thinking.”"], options: {
            easy: [
              { text: "“You're right to be careful. I'd be afraid of ruling too.”", ok: true, why: "“Afraid OF + -ing.” The broom stops." },
              { text: "“You're right to be careful. I'd be afraid of rule too.”", ok: false, why: "After “of”, -ing: “afraid of rulING”." },
              { text: "“You'd be a wonderful queen, you're so beautiful!”", ok: false, why: "Perfect grammar. She has started sweeping your feet. She doesn't want compliments: tell her that being afraid is reasonable." }],
            mid: [
              { text: "“You're right to be careful. I'd be afraid of ruling too.”", ok: true, why: "“Afraid of” + “-ing”." },
              { text: "“You're right to be careful. I'd be afraid to ruling too.”", ok: false, why: "We say “afraid of ruling”." },
              { text: "“You have reason to be careful. I'd be afraid of rule too.”", ok: false, why: "After “of” we use “-ing”, and in English you “are right”." }],
            full: [
              { text: "“Then you're the only one here I'd trust to do it. Anyone who isn't scared of it hasn't understood it.”", ok: true, why: "“Trust somebody TO do.” It isn't a compliment, it's an argument. The broom stops." },
              { text: "“Then you're the only one here I'd trust doing it. Anyone who isn't scared of it hasn't understood it.”", ok: false, why: "“Trust somebody TO DO something.”" },
              { text: "“But you were born to rule! It's your destiny!”", ok: false, why: "Not a mistake in it, and she's sweeping your feet. She isn't Vesper. Admit that she's right to be scared." }] } },
          { say: ["She leans on the broom. “If I make a mistake,” she says, “who's going to stop me?”", "She rests on her broom. “And if I make a mistake?” she says. “Who will stop me?”",
          "She leans on her broom. “And suppose I went wrong,” she says. “Who'd there be to stop me?”"], options: {
            easy: [
              { text: "“They would. They enjoy saying no.”", ok: true, why: "“Enjoy + -ing.” Something happens to her face. It might be a smile." },
              { text: "“They would. They enjoy to say no.”", ok: false, why: "“Enjoy sayING.”" },
              { text: "“They would. They enjoy saying not.”", ok: false, why: "“Say NO.”" }],
            mid: [
              { text: "“They would. They enjoy saying no.”", ok: true, why: "“Enjoy” is followed by “-ing”." },
              { text: "“They would. They enjoy to say no.”", ok: false, why: "After “enjoy” we use “-ing”." },
              { text: "“They will would. They enjoy saying no.”", ok: false, why: "We can't use two modal verbs together." }],
            full: [
              { text: "“You could insist on being contradicted. Every Tuesday, say.”", ok: true, why: "“Insist ON + -ing”, in the passive: “being contradicted”. A constitution in one line." },
              { text: "“You could insist to be contradicted. Every Tuesday, say.”", ok: false, why: "“Insist ON beING contradicted.”" },
              { text: "“You could insist on be contradicted. Every Tuesday, say.”", ok: false, why: "After “on”, -ing: “on BEING contradicted”." }] } },
        ],
        end: ["Princess Mellis finishes the corridor first. She can't bear leaving a thing half done. Then she takes the jar, and puts a finger in it, and thinks. “I'll come,” she says, “but I'm bringing the broom.” She rolls some of the yellow wax into two little balls and puts them in your hand. “In case you hear it,” she says. “It's when it's kindest that you have to look out.” Behind you a door opens. “You aren't seriously thinking of taking HER?” says Vesper.",
          "Princess Mellis finishes sweeping the corridor first, because she hates leaving things half done. Then she takes the jar, tastes the jelly with one finger and thinks. “I will come,” she says. “But I am bringing my broom.” She makes two small balls of yellow wax and puts them in your hand. “In case the voice talks to you,” she says. “Be most careful when it sounds most kind.” A door has opened behind you. “You aren't really going to take HER?” says Vesper, the other princess.",
          "Princess Mellis does the rest of the corridor first, since she can't abide leaving a thing half done. Then she takes the jar from you, tries it with a finger, and thinks. “I'll come,” she says. “I'm bringing the broom, though.” She works some of the yellow wax into a couple of little balls, and puts them in your hand. “In case it tries it on with you,” she says. “It's when it's at its kindest that you want to look out.” A door has opened behind you. “You're never seriously considering taking her?” says Vesper."],
        fail: "“That's very nice of you,” says Mellis, in the voice of somebody who has stopped listening. She sweeps round your feet. Then she sweeps your feet." },
      { type: "choose", at: "queenless_skep", save: "queen", go: "Bring the new queen to the Skep", npc: DROWSE,
        text: [`Both of them have come. The whole hive is out on the straw, looking. The old queen died at noon. It's very quiet.

Vesper stands up as straight as a sword. “I'll win you wars,” she says. “I'll build you walls. Nobody will ever steal from you again. You will never need to be afraid. You'll only need to obey.” Some of the young ones begin to hum, quite loudly.

Mellis hasn't stood up. She has noticed that the entrance is dirty.

“I can't promise anything,” she says. “I'll probably get it wrong. I'd want you to tell me.”

Old Drowse turns to you. “You've met them both,” she says. “We trust you to choose.”`,
        `Both princesses have come. All the bees of the hive have come out to look at them. The old queen died at midday, and since then nobody has sung.

Vesper stands very straight. “I will win your wars,” she says. “I will build you walls. Nobody will ever steal from you again, and you will never be afraid. I only ask that you do what I tell you.” Some of the young bees start to sing, quite loudly.

Mellis is still near the door, because she has noticed that it needs cleaning.

“I'm afraid that I can't promise you anything,” she says. “I expect that I will make mistakes. I will need you to tell me.”

Old Drowse turns to you. “You have talked to both of them,” she says. “We will let you choose.”`,
          `They've both come. The entire hive has turned out on to the straw to look at them. The old queen died at midday, and nobody's hummed since.

Vesper's drawn herself up like a sword. “I shall win you your wars,” she says. “I'll build you walls. You'll never again be stolen from, and you'll never need to be afraid. All that I'd ask is that you do as you're told.” One or two of the younger ones have started humming, rather loudly.

Mellis is still over by the entrance. She'd noticed that it wanted sweeping.

“I'm afraid I can't promise you anything,” she says. “I expect to get it wrong. I'd be relying on you to say so.”

Old Drowse turns to you, and leans on her stick. “You've had a chance of talking to them both,” she says. “We'd trust you to choose.”`],
        question: "Who do you recommend?",
        choices: [
          { id: "mellis", text: "Mellis.", result: "“NO,” says a very small bee at the back, just to see what happens. There's a terrible silence. “Why not?” asks Mellis. She really wants to know. The small bee can't think of a reason. She has never been asked before. And then they all begin to hum at once, every one of them a different tune. It's awful. The new queen puts her hands over her ears, and she's laughing. The honey's cheaper after that. They voted on it.", gift: { shards: 6 } },
          { id: "vesper", text: "Vesper.", result: "The young ones cheer. By evening there's a wall. By the next morning there's a gate in the wall, and a price for going through it. No bandit comes near. They're strong, and safe, and they've all learned to stand in line. Mellis goes back to the nursery with her broom. At the gate Old Drowse says “No,” from habit, and somebody writes down her name.", gift: { items: ["aegis", "potion"] } },
        ] },
    ],
    epilogueOn: "queen",
    epilogue: { mellis: "The last free hive has a queen who can't bear giving orders. It hasn't been so badly organised for years, and it has never been so loud, and nobody would dream of leaving.", vesper: "The last free hive has a queen, and a wall, and an army. It's still free. You say it to yourself again as you pay to get out." },
    reward: { xp: 255, shards: 10, items: ["potion", "aegis"], piece: "ozme_ring", best: ["scroll"] },
  },

  m17_3: {
    code: "M17-3", bestAt: 6, title: "Yours Stickily, Anonymous", kind: "Blackmail", minutes: 15,
    about: "Somebody knows what the captain did on the night of the flood, and is asking for a very strange price.",
    intro: [`Hunter,

Captain Beatrix Combe of Combwick is receiving letters without a signature. They say: “I know what you did on the night of the resin flood. Leave five sacks of smokeleaf by the terrace wall, or everybody will know.”

It's blackmail. But it's an odd kind. People who do this usually ask for money. Who'd want that much smokeleaf? It only makes bees sleep.

The captain won't tell me what she did. She only says that she regrets it, and that she'd do it again.

She'd like you to find out who's writing, before the next sack is due. There are three people who were near the quarry that night.

Read every word carefully. “I stopped to look” and “I stopped looking” aren't the same thing. Somebody could go to prison for the difference.`,
      `Hunter,

Captain Combe in Combwick is receiving letters without a name. They say: “I know what you did on the night of the resin. Leave five sacks of smokeleaf behind the wall, or everybody will know.” Resin is the thick golden liquid that filled the quarry, the place where people cut stone.

That is blackmail: somebody wants something so that they will keep a secret. But it is strange. Usually they want money. Why would anybody want so much smokeleaf? It only makes bees sleep.

The captain will not say what happened that night. She only says that she is sorry, but that she would do it again.

She wants to know who is writing before the next payment. Three people were near the quarry that night.

Read every word slowly. “Stop to look” and “stop looking” are completely different things, and somebody could go to prison because of it.`,
          `Hunter,

Captain Combe, over at Combwick, has been getting letters. They aren't signed. “I know what you did on the night of the resin,” they go. “Five sacks of smokeleaf behind the terrace wall, or they'll all know.”

That's blackmail, clearly enough. All the same, it's a peculiar sort. It's money that they're generally after. What would anyone want with that much smokeleaf? There's nothing it does but send bees to sleep.

The captain won't be drawn on what it was. All she'll say is that she regrets doing it, and that if she had to, she'd do it again.

She'd like to know who it is before the next lot falls due. There are three people who were in the neighbourhood of the quarry that night.

I'd go slowly over every word, if I were you. There's a world of difference between stopping to look and having stopped looking. A person might be hanged on it.`],
    steps: [
      { type: "read", at: "wax_exchange", title: "The latest letter", npc: { name: "Rufus Candler, broker", sprite: "npc_candler" }, go: "Read the letter at the Wax Exchange",
        text: [`The letters arrive at the messenger's desk of the Exchange. Rufus Candler, the wax broker, brings you the last one, holding it by one corner.

“Dear Captain,
I REMEMBER WATCHING YOU STOP TO LOCK THE LOWER GATE. There were two men outside. You didn't stop to count.
Please don't forget to leave the sacks. I'm sorry to ask again.
Yours stickily.”

“‘I'm sorry to ask again’!” says Candler. “What sort of criminal is that?” He wipes his fingers. “It wasn't me,” he adds. “I'd stopped working there at noon. Ask anybody.”

You look at the letter again. There's a grey, greasy mark on it.`,
        `The letters arrive at the Wax Exchange, the market where wax and gossip are sold. Rufus Candler, who sells wax, holds the last one by one corner.

“Dear Captain,” it says. “I remember watching you stop to lock the lower gate. There were two men still outside. You never stopped to count. Please don't forget to leave the sacks. I am sorry that I have to ask again. Yours stickily.”

“‘I am sorry that I have to ask’!” says Candler. “What kind of criminal says that?” He cleans his fingers. “It wasn't me, by the way. I had stopped working at twelve that day. Ask anybody.”

You hold the letter up to the light. At the bottom there is a grey, greasy mark.`,
          `The letters come through the messenger's desk at the Exchange. Rufus Candler, who's in wax, brings you the most recent of them, pinched by one corner.

“Dear Captain,” it says. “I remember watching you stop to lock the lower gate. There were two men still outside. You never stopped to count. Please don't forget to leave the sacks. I'm sorry to have to ask again. Yours stickily.”

“‘Sorry to have to ask’!” says Candler. “What kind of a crook do you call that?” He's wiping his fingers. “It's nothing to do with me, by the way. I'd stopped working by noon that day. You can ask anyone you like.”

You turn it to the light. There's a smear across the bottom, something grey, and rather greasy.`],
        question: "What does the letter tell you about the writer?",
        choices: [
          { text: "That they were at the quarry at night and saw her.", ok: true, result: "“I remember watchING you”: it's a memory of something that really happened. Whoever wrote it was there, in the dark, near the lower gate. So who was still at the quarry when it got dark? They keep a register of the shifts. The workers swear that it's still there, under the amber. You can read through amber, if you've got a lamp." },
          { text: "That somebody told them about it.", ok: false, result: "“I REMEMBER WATCHING you.” It was with their own eyes! They were there, in the dark, near the lower gate. So who was still at the quarry when it got dark? They keep a register of the shifts. It's under the amber, but you can read through amber, if you've got a lamp." },
          { text: "That they've forgotten something.", ok: false, result: "“Please don't forget to leave the sacks”: that's for the captain. The writer REMEMBERS WATCHING her, with their own eyes! They were there, in the dark, near the lower gate. So who was still at the quarry when it got dark? They keep a register of the shifts. It's under the amber, but you can read through amber, if you've got a lamp." },
        ] },
      { type: "read", at: "set_quarry", title: "The register in the amber", prop: "ui_read", go: "Look for the register in the Set Quarry",
        text: [`You lie down on the amber with your lamp. A metre below you, open on a table, just as it was that night, is the register.

“CANDLER stopped working here at noon. Went to lunch.
PETRA BRASK, seamstress, left at five to fetch some veils.
LINNOCK HADROW, bell-ringer, stopped to oil the gate bell at dusk.
Two men still below. Must remember to call them up.”

The last line isn't finished. The pen is still there, standing up in the amber by itself.

You think about the man with the pen. Then you think about a locked gate, and two men outside.`,
        `You lie down on the hard resin with your lamp. About a metre below, inside it, there is a table with the work register, a book of who worked when, still open.

“Candler stopped working here at twelve and went to lunch. Petra Brask, who makes veils, left at five to fetch more. Linnock Hadrow, the bell-ringer, stopped to oil the bell on the lower gate when it got dark. Two men are still down below. I must remember to call”

The sentence stops there. The pen is still standing on the page, all by itself.

You think about the person who was holding it. Then you think about a gate, and two men on the other side.`,
          `You stretch out on the amber with your lamp beside you. It's about a yard down: a table, with the register lying open on it, exactly as it was on the night.

“Candler stopped working here at noon and went off to his lunch. Petra Brask, seamstress, left at five to fetch veils. Linnock Hadrow, bell-ringer, stopped to oil the bell on the lower gate, dusk. Two men still down below. Must remember to call”

It breaks off there. The pen hasn't been put down. It's standing on its point in the amber, all by itself.

You think for a while about whoever had been holding it. And then you think about a gate, and about two men on the other side.`],
        question: "Who was still there when it got dark?",
        choices: [
          { text: "Linnock Hadrow. He'd stopped TO oil the bell.", ok: true, result: "Candler stopped workING: he was gone by noon. Petra left at five. But Hadrow stopped TO oil the bell: he stood there, by the lower gate, at dusk, with a can of grease. Grease! You take out the letter and smell the mark. But why would a bell-ringer want smokeleaf? The next sacks are waiting behind the terrace wall. You could see where they go." },
          { text: "Rufus Candler. He'd stopped working there.", ok: false, result: "“Stopped workING” means that he'd finished! He was at lunch. Now look at Hadrow: he “stopped TO oil the bell”. He stood there, by the lower gate, at dusk, with a can of grease. Grease! You take out the letter and smell the mark. But why would a bell-ringer want smokeleaf? The next sacks are waiting behind the terrace wall. You could see where they go." },
          { text: "Petra Brask. She was fetching veils.", ok: false, result: "She LEFT at five to fetch them. It wasn't dark. Now look at Hadrow: he “stopped TO oil the bell”. He stood there, by the lower gate, at dusk, with a can of grease. Grease! You take out the letter and smell the mark. But why would a bell-ringer want smokeleaf? The next sacks are waiting behind the terrace wall. You could see where they go." },
        ] },
      { type: "fight", at: "smoke_terraces", foes: [firebrand], go: "Watch the sacks at the Smokeleaf Terraces", text: "Five sacks are standing behind the wall. You hide and you wait. At midnight somebody comes. But it's the wrong somebody: a woman with red hair and a burning stick. She sets fire to hives for a living, and she can't stand smokeleaf. Bees that are asleep don't run away, and if they don't run away, she doesn't get the honey. “I never leave a thing unburnt,” she says. She's looking at the sacks. Then she's looking at you.", won: "She runs off with her sleeve on fire. The bell-ringer never came: he must have seen the light. But he's left something from the last time. One empty sack, folded up very neatly. There's grey grease on it, and there's fresh pollen on the inside. FRESH. Somebody is keeping bees. You look up at the Silent Belfry." },
      { type: "talk", at: "silent_belfry", npc: HADROW, go: "Speak to the bell-ringer at the Silent Belfry",
        scene: "At night beside a great bell on a pile of stones. The bell hasn't been rung for years. The player has worked out that the bell-ringer Linnock Hadrow wrote the anonymous letters, and wants to know why he needs so much smokeleaf.",
        open: ["The bell-ringer is sitting with his back against the bell, like somebody holding a door shut. His fingers are swollen. “It's broken,” he says. “Don't touch it.”",
          "The bell-ringer, the man who rings the big bell, is sitting with his back against it, as if he was holding a door shut. All his fingers are swollen from bee stings. “It's broken,” he says. “Please don't touch it.”",
          "The bell-ringer's sitting with his back up against the bell, rather as you might sit against a door. All of his fingers are swollen. “It's broken,” he says. “I'd rather you didn't touch it.”"],
        goals: [
          { id: "letters", text: "Tell him that you know about the letters", rule: "The player has said that they know he wrote the letters." },
          { id: "why", text: "Ask why he needs the smokeleaf", rule: "The player has asked what the smokeleaf is for or what is in the bell." },
          { id: "men", text: "Ask what happened to the two men", rule: "The player has asked about the two quarrymen outside the gate." },
        ],
        script: [
          { say: ["You can hear something. It's very quiet. It's coming from inside the bell.", "You hear a very soft sound. At first you thought that it was in your ears, but it comes from inside the bell.",
          "There's a sound. It's so faint that you'd taken it for your own ears. It seems to be coming from inside the bell."], options: {
            easy: [
              { text: "“I know you wrote the letters. I'm not angry.”", ok: true, why: "Clear and calm. He shuts his eyes, and he breathes out." },
              { text: "“I know you have written the letters last week. I'm not angry.”", ok: false, why: "“Last week” is finished: “you WROTE the letters last week”." },
              { text: "“I know you wrote the letters. I don't angry.”", ok: false, why: "“I'M NOT angry.”" }],
            mid: [
              { text: "“I know you wrote the letters. I'm not angry.”", ok: true, why: "A past action: “you wrote”." },
              { text: "“I know you did wrote the letters. I'm not angry.”", ok: false, why: "In a positive sentence we don't need “did”." },
              { text: "“I know you have written the letters yesterday. I'm not angry.”", ok: false, why: "With “yesterday” we use the past simple." }],
            full: [
              { text: "“You regret writing them, don't you? You kept apologising.”", ok: true, why: "“Regret + -ing”: be sorry for something you did. “Keep + -ing.” He shuts his eyes." },
              { text: "“You regret to write them, don't you? You kept apologising.”", ok: false, why: "“Regret TO say” is for giving bad news now. For the past: “regret writING”." },
              { text: "“You regret writing them, don't you? You kept to apologise.”", ok: false, why: "“Keep apologisING.”" }] } },
          { say: ["“I've never been any good at asking,” says Hadrow. “I tried asking her. I got as far as the door. Then I went home and wrote THAT.”", "“I have never been good at asking for things,” says Hadrow. “I tried. I even walked to her door. And then I went home and wrote that.”",
          "“I've never been any use at asking for things,” says Hadrow. “I did try. I got to her door, even. And then I went home and wrote that.”"], options: {
            easy: [
              { text: "“What do you need the smokeleaf for?”", ok: true, why: "“What… for?”: the preposition goes at the end." },
              { text: "“For what do you need the smokeleaf for?”", ok: false, why: "One “for” is enough: “What do you need it FOR?”" },
              { text: "“What do you need the smokeleaf to?”", ok: false, why: "“What… FOR?”" }],
            mid: [
              { text: "“What do you need the smokeleaf for?”", ok: true, why: "“What… for?” asks about the purpose." },
              { text: "“For what do you need the smokeleaf for?”", ok: false, why: "We say “for” only once." },
              { text: "“What you need the smokeleaf for?”", ok: false, why: "A question needs “do”." }],
            full: [
              { text: "“What is it you're so afraid of waking?”", ok: true, why: "“Afraid of + -ing.” You're both looking at the bell." },
              { text: "“What is it you're so afraid to wake up it?”", ok: false, why: "“What” is already the object: no “it”. “Afraid of waking.”" },
              { text: "“What is it you're so afraid of wake?”", ok: false, why: "After “of”, -ing: “wakING”." }] } },
          { say: ["He lifts the edge of the bell by one finger. Inside it's gold and warm. There are hundreds of them, very small, and they're all asleep. “They're free,” he whispers. “If they hear the note, they'll stop being. So I keep them sleeping. And I can't ring.”", "He lifts the edge of the bell a little. Inside it is golden and warm. There are hundreds of tiny bees, and all of them are asleep. “They are free,” he whispers. “But if they hear that song only once, they will not be free any more. So I keep them asleep. That is why I can't ring the bell.”",
          "He raises the rim of the bell by an inch. It's all gold in there, and warm. There must be hundreds of them, tiny, and every one's asleep. “They're free,” he whispers. “They'd only have to hear it once and they wouldn't be. So I've kept them under. And I haven't been able to ring.”"], options: {
            easy: [
              { text: "“And the two men? Did they die?”", ok: true, why: "The question that the captain has never dared to ask." },
              { text: "“And the two men? Did they died?”", ok: false, why: "After “did”: “DIE”." },
              { text: "“And the two men? Were they die?”", ok: false, why: "“DID they die?”" }],
            mid: [
              { text: "“And the two men? Did they die?”", ok: true, why: "A short past question: “Did they die?”" },
              { text: "“And the two men? Did they died?”", ok: false, why: "After “did” we use the basic verb." },
              { text: "“And the two men? Have they die?”", ok: false, why: "For a finished past event we use “did”." }],
            full: [
              { text: "“And the two she locked out? Did they manage to get clear?”", ok: true, why: "“Manage TO do”: succeed. The question that the captain has never dared to ask." },
              { text: "“And the two she locked out? Did they manage getting clear?”", ok: false, why: "“Manage TO GET.”" },
              { text: "“And the two she locked out? Did they succeed to get clear?”", ok: false, why: "“Succeed IN gettING”, or “manage to get”." }] } },
        ],
        end: ["“Die?” says Hadrow. He's surprised. “They climbed out by the goat path. They keep a tavern now, on the coast. They send me a card every midwinter.” He stops. You're staring at him. “She doesn't KNOW?” he says. “Five years? She thinks that she…” He looks at his hands. “I wrote that they were outside,” he says slowly. “I never stopped to think that I'd forgotten to say the rest.”",
          "“Die?” says Hadrow, very surprised. “No, they climbed up the goat path. Now they have a tavern on the coast. They send me a card every midwinter.” Then he sees your face. “She doesn't know?” he says. “All these years? She has been thinking that she…” He looks at his hands. “In my letter I wrote that they were outside,” he says slowly. “I didn't think that I had forgotten to write the rest.”",
          "“Die?” says Hadrow, in some surprise. “They went up by the goat path. They have a tavern now, down on the coast. I have a card from them every midwinter.” Then he sees your face, and stops. “She doesn't know?” he says. “All this time? She's been thinking that she'd…” He looks down at his hands. “I put that they'd been outside,” he says slowly. “It never crossed my mind that I'd forgotten to say the rest.”"],
        fail: "“It's broken,” says Hadrow again. He puts his back against the bell and looks at the sky. He isn't a bad man, and he's a dreadful liar. Try being patient." },
      { type: "choose", at: "silent_belfry", save: "bell", go: "Decide what to do about the bell-ringer", npc: { name: "Linnock Hadrow, bell-ringer", sprite: "npc_hadrow" },
        text: [`Down in Combwick there's a light in the captain's window. There always is. She hasn't slept through a night for five years.

You could go down and give her the name. She would arrest him, and quite right too. The letters would stop. But nobody would look after what is in the bell.

Or you could try to persuade the two of them to talk. She'd have to say what she did, in front of everybody. He'd have to say what he wrote. Neither of them wants to.

“I'd rather go to prison than knock on that door,” says Hadrow. He means it.`,
        `There is a light in the captain's window, down in the village. There usually is. She probably hasn't slept well for five years.

You could go down and tell her his name. She would have him arrested, and nobody could say that she was wrong. There would be no more letters. There would also be nobody to look after the bees inside the bell.

Or you could try to make the two of them talk. She would have to say what she did in front of the whole village, and so would he. Neither of them wants to.

“I would rather go to prison than knock at her door,” says Hadrow. He is serious.`,
          `There's a light in the captain's window, down in Combwick. There generally is. It must be five years since she slept a night through.

You might go down there and give her the name. She'd have him arrested, and you couldn't say that she'd be wrong. There'd be no more letters. There'd be nobody to see to what's in the bell, either.

Or you might try talking the pair of them into talking. She'd have to own up to it, with the whole village listening. So would he. You can't see either of them jumping at it.

“I'd sooner go to prison than knock at that door,” says Hadrow. He isn't joking.`],
        question: "What do you do?",
        choices: [
          { id: "confess", text: "Persuade them both to tell the truth.", result: "It takes you until dawn, and you go up and down that hill six times. In the end they're standing in the square, each looking at their own boots. “I locked the gate,” says the captain. “I'm the one who wrote,” says Hadrow. “And they keep a TAVERN, Beatrix.” She sits down on the ground. She laughs, and then she isn't laughing. That night she sleeps for fourteen hours. When she wakes up she goes and holds the ladder, while he moves the little hive to a warm chimney and hangs the rope.", gift: { shards: 7 } },
          { id: "report", text: "Give her his name. Blackmail is blackmail.", result: "She pays you well. They fetch him in the morning, and he comes quietly. He seems almost relieved. He only asks if somebody could stop by the belfry with a little smoke, now and then. Nobody remembers to. On the third day a small swarm comes out of the bell, in perfect rows, humming one note. You never told her about the tavern. You remember it a week later, in the middle of the night.", gift: { shards: 11 } },
        ] },
    ],
    epilogueOn: "bell",
    epilogue: { confess: "There are no more letters in Combwick, except a card from the coast with a tavern on it. The bell has a rope. It's rung on Sundays, badly, by a captain who's had some sleep.", report: "There are no more letters in Combwick. The bell doesn't ring. There's still a light in the captain's window at night." },
    reward: { xp: 275, shards: 11, items: ["scroll", "amulet"], piece: "ozme_seal", best: ["potion"] },
  },

  m17_4: {
    code: "M17-4", bestAt: 6, title: "The Note Beneath the Hum", kind: "The deep comb", minutes: 16, after: ["m17_1", "m17_2", "m17_3"],
    about: "All the hives of the canyon obey one voice. Find out whose it is.",
    intro: [`Hunter,

By now you've heard it too. All the hives of Ozmerell are humming the same note, day and night. A musician here says that it's an A. A mother says that it sounds like somebody asking for something.

The bees work until they fall out of the air. Nobody is hitting them. Nobody is shouting at them. They simply can't think of a reason to stop.

The sound comes from the end of the canyon, from the Hollow Comb. It has been empty for a hundred years.

Before you go, try to find out two things. What is it? And how can you listen to it without obeying? There are people who did.

And please, if a kind voice suggests having a rest, remember that I didn't send it.`,
      `Hunter,

You have probably heard it by now. Every hive in Ozmerell is singing the same note, day after day. A musician says that it is an A. A mother says that it sounds like somebody who wants something.

The bees work until they fall down, and I mean that exactly. Nobody hits them or shouts at them. They just can't think of a reason to stop.

The sound comes from the far end of the canyon, from a place called the Hollow Comb. A comb is the wax house that bees build. It has been empty for a hundred years.

Before you go in, find out two things. What is it? And how can somebody hear it and not obey? It is possible, because some have done it.

And if a kind voice tells you to have a rest, please remember that it isn't me.`,
          `Hunter,

You'll have heard it yourself by this time. There isn't a hive in Ozmerell that's not on that same note, day in, day out. There's a musician here who tells me it's an A. There's a mother who says it's the sound of someone wanting something.

They work until they drop. I mean it literally; you can find them on the ground. They aren't beaten, and they aren't bullied. It's just that none of them seems able to think of a reason for stopping.

It's coming from the far end, from what they call the Hollow Comb. That's been standing empty for a century.

I'd want to know two things before I went in there. One is what it is. The other's how a person might hear it and not do as they're told. It can be done, because there are those who've done it.

And if some kind voice should suggest your having a rest, do please bear in mind that it wasn't me.`],
    steps: [
      { type: "read", at: "combwick", title: "The kindest voice", npc: COMBE, go: "Speak to the people of Combwick who have heard the voice",
        text: [`Three people went to look at the Hollow Comb last month. They came back on the fourth day. The captain takes you to see them.

“I WANTED TO GO ON,” says the first. “Then somebody said, ‘Why not stop walking?’ And I stopped.”
“She never ordered us to do anything,” says the second. “She INVITED us to carry a bucket.”
“I carried it for three days,” says the third. “I don't regret it! It was so nice to be asked.”

They're smiling. Their hands are covered with blisters. All three are humming quietly, the same note.

“How did you get away?” you ask.

“It rained,” says the first. “I couldn't hear her for the rain. And I thought: I've left the stove on.”`,
        `Three people went to look, last month, and they came back after four days. The captain takes you to see them.

“I really wanted to continue,” says the first. “Then somebody said, ‘Why not stop walking?’, and I couldn't think why not.” “She didn't give us orders,” says the second. “She invited us to carry a bucket.” “I carried mine for three days,” says the third. “And I don't regret it at all! It is so nice to be asked.”

All three have the same smile and sore feet, and they are humming very quietly.

You ask how they escaped.

“It started to rain,” says the first. “We couldn't hear her because of the noise. And suddenly I remembered that I had left the fire on.”`,
          `There were three of them who went up to have a look, last month. It was the fourth day before they were back. The captain takes you round to see them.

“I'd every intention of going on,” says the first. “And then somebody said, ‘Why not stop walking?’, and do you know, I couldn't see why not.” “It isn't as if she ordered us about,” the second says. “She invited us to carry a bucket.” “I carried mine for three days,” says the third. “I don't regret it for a moment! It's so nice to be asked.”

They've all got the same smile, and they've all got blisters. All three of them are humming, just under their breath.

And how had they come away, you ask.

“It came on to rain,” says the first. “You couldn't hear her for it. And I suddenly thought, I've left the stove on.”`],
        question: "How does the voice work?",
        choices: [
          { text: "It doesn't order anybody. It suggests, and nobody finds a reason to refuse.", ok: true, result: "That's the frightening part: they'd all thank her. But when they couldn't HEAR her, they remembered who they were. So it isn't enough to be strong. You need to keep from hearing it, or you need something louder. “In the quarry they once found something,” says the captain. “In the amber. My grandmother stopped looking at it. She wouldn't tell us why.”" },
          { text: "It threatens people.", ok: false, result: "They're SMILING! It never threatens. It invites, it suggests, it asks, and nobody can think of a reason to refuse. But when they couldn't HEAR her, they remembered who they were. “In the quarry they once found something,” says the captain. “In the amber. My grandmother stopped looking at it. She wouldn't tell us why.”" },
          { text: "It pays them well.", ok: false, result: "They were paid in blisters. No: it invites, it suggests, it asks so nicely that nobody can think of a reason to refuse. But when they couldn't HEAR her, they remembered who they were. “In the quarry they once found something,” says the captain. “In the amber. My grandmother stopped looking at it. She wouldn't tell us why.”" },
        ] },
      { type: "read", at: "set_quarry", flag: "wing", title: "Another spring", prop: "mural", go: "Look for an older story in the Set Quarry",
        text: [`Amber keeps everything. At the deepest side of the quarry there's a block as big as a house, and it's very old. You put your lamp against it.

There are bees in it. Thousands. They're in perfect rows, and they are all carrying something, and they're terribly thin. It has happened before.

In front of them there's a shape. At first you think that it's a queen: it's huge, and yellow, and made of wax. But the wax has cracked, on one side, under the shoulder. Through the crack something is coming out.

It's grey. It's folded very small, like a tent. It has dust on it, and a pattern like an eye.`,
        `Anything that falls into amber, the hard golden resin, stays there. On the deep side of the quarry there is a block as big as a house, much older than the rest. You hold your lamp against it.

It is full of bees. There are thousands of them in lines, all carrying something, and they are very thin. So this has happened before.

In front of them there is a big shape. You think that it is a queen: it is huge and yellow and made of wax. But it is broken on one side, under the shoulder, and something is coming out.

It is grey. It is folded very small, like a tent. It is covered in dust, and there is a mark on it that looks like an eye.`,
          `Amber doesn't let go of a thing. Over on the deep side of the quarry there's a block of it the size of a house, a great deal older than the rest. You hold your lamp up against it.

It's full of bees. There are thousands, in ranks, and there's not one that isn't carrying something, and they're as thin as wire. So this isn't the first time.

There's a shape standing in front of them. You take it for a queen; it's vast, and yellow, and it's all made of wax. But it's split, down the one side, just below the shoulder, and there's something pushing out through the split.

It's grey. It's been folded up very small, the way that a tent is. There's a bloom of dust on it, and there's a mark there like an eye.`],
        question: "What is inside the wax?",
        choices: [
          { text: "A moth. The queen is only a costume.", ok: true, result: "Moths don't make wax, and they don't make honey, and there's one kind that can copy the song of a queen so well that the bees will feed it. You've read about it. It was the size of your thumb. You look carefully at where the crack is: just under the shoulders, where the wings are folded. That's where you'll have to hit it." },
          { text: "A very old bee.", ok: false, result: "With DUST on its wings, and an eye on them? You feel sure that you've read about something like this… but the lamp goes out, and in the dark all those thin bees seem to have turned their heads. You can come back and look again." },
          { text: "A second queen.", ok: false, result: "Queens don't have dusty wings with eyes on them. You feel sure that you've read about something like this… but the lamp goes out, and in the dark all those thin bees seem to have turned their heads. You can come back and look again." },
        ] },
      { type: "read", at: "royal_nursery", flag: "wax", title: "Those who didn't sleep", prop: "ui_match", go: "Find out who stayed awake in the Royal Nursery",
        text: [`A hundred golden cells. In each of them a princess is asleep, smiling. You walk along on the tips of your toes.

In the walls you can hear it, very faint: “Why not stop worrying? Why not lie down?” It IS tiring, going on tiptoe. You could sit for a minute.

Two of the cells are empty. On the floor of both of them there are some little yellow balls. They're soft, and they're the size of… you look round. It's the size of an ear.

On the wall somebody has written with the end of a broom: “IT ISN'T RUDE TO STOP LISTENING.”

“Why not sit down?” says the wall. You notice that you're sitting down.`,
        `There are a hundred golden rooms, and in each one a princess is sleeping with a smile on her face. You walk very quietly, on your toes.

If you listen, you can hear it in the walls. “Why not stop worrying?” it says. “Why not lie down?” Walking on your toes really does hurt your legs. You could sit down for a minute.

Two rooms are empty. On the floor of each one there are some soft yellow balls. They are just the right size for, well, an ear.

Somebody has written on the wall with the end of a broom: “It isn't rude to stop listening.”

“Why not sit down?” says the wall. You realise that you are already sitting.`,
          `There are a hundred golden cells, and in every one there's a princess lying asleep with a smile on her face. You go along on tiptoe.

If you listen, it's there in the walls. “Why not stop worrying?” it's saying. “Why not lie down?” It really is rather hard on the calves, tiptoe. You might take the weight off for a minute.

There are two that are empty. On the floor in each of them you find a few little yellow pellets. They're soft. They'd be about the right size, you think, for, well, and you look about you. For an ear.

Someone's written on the wall with the end of a broom. “It isn't rude to stop listening,” it says.

“Why not sit down?” says the wall. It occurs to you that you have.`],
        question: "What do you do?",
        choices: [
          { text: "Put the wax in my ears, and stand up.", ok: true, result: "“Why not…” says the wall, and then it's gone. There's only a soft roaring, like the sea, and your own heart. You're on your feet. You're wide awake. You hadn't noticed how nearly you weren't. You make two good plugs for later, and you go and stand outside in the sun until your hands stop shaking." },
          { text: "Rest for just one minute.", ok: false, result: "It's the captain who finds you. She has cotton in her ears, and she pulls you out by the feet. It wasn't one minute. It was four hours, and you were smiling. She has to slap you twice, and she rather enjoys it. The wax is still in there. You can come back for it." },
          { text: "Answer the wall politely.", ok: false, result: "You say, “No, thank you,” and it says, “Why not?”, and you say… and you can't think of anything. It's the captain who finds you. She has cotton in her ears, and she pulls you out by the feet. The wax is still in there. You can come back for it." },
        ] },
      { type: "fight", at: "thousand_doors", foes: [knight], go: "Get past the Wall of a Thousand Doors", text: "They go in and out, in and out. Nobody looks at you. You're beginning to hope. Then you see somebody who isn't a bee. He's wearing the golden armour of the beekeepers of Ozmerell, and there's honey running out of the helmet. He used to protect these hives. He came up here to free them, and somebody asked him, very nicely, to stop. “Halt,” he says. “Or don't. No. Halt.” There's something in his voice that's trying to get out.", won: "He falls on one knee. The hum stops, inside the helmet, and there's a man there, crying. “I remember coming to help them,” he says. “I remember that. Then I remember a bucket.” He gives you his place on the path. “Don't talk to her,” he says. “Whatever you do. She's so NICE.”" },
      { type: "choose", at: "hollow_comb", go: "Look into the Hollow Comb", title: "The queen who was asked for", prop: "shrine",
        text: [`Between the two golden falls you look in.

She fills the whole comb. She's yellow and smooth and beautiful, like a candle as big as a church. The bees come in rows, and they give her everything that they've got. She opens her mouth, and she shuts it. Nobody sings to her. She sings to them, and they give her back her own note, all of them together, a thousand times.

Then there's a small pause. One bee has fallen. The note is weaker by one voice.

She stops eating. You see her turn her great head from side to side, quickly, like a child that has woken up in the dark. “Go on,” she says. “Why have you stopped? Please. Go on.”

They go on. You see her shoulders come down.`,
        `You look in between the two falls of golden resin.

She fills the whole comb. She is yellow, smooth and very beautiful, like a candle as big as a church. The bees come to her in lines and give her everything that they have. She opens and closes her mouth. She hums, and a thousand voices hum it back to her exactly in the same way.

Then there is a small hole in the sound. One bee has fallen, so there is one voice less.

She stops eating. Her enormous head turns quickly from side to side, like a child who wakes up in the dark. “Don't stop,” she says. “Why have you stopped? Oh, please. Do go on.”

The bees go on, and her shoulders relax.`,
          `You look in, from between the two golden falls.

She takes up the whole of the comb. She's yellow, and smooth, and really very lovely, like a candle that somebody's made as big as a church. They're coming up to her in files, and handing over everything they've got. She opens her mouth, and she shuts it. She hums, and it comes back to her from a thousand throats, exactly as she'd sent it.

Then there's a break in it, hardly anything. One of them has dropped. The note's short of a voice.

She's stopped eating. You watch that huge head turning from side to side, too fast, as a child's does when it's woken up in the dark. “Go on,” she's saying. “Why have you stopped? Oh, please. Do go on.”

They go on. You can see her shoulders come down.`],
        question: "You've seen who it is. What now?",
        choices: [
          { text: "Stop your ears, and go back step by step.", result: "You don't hear what she says to your back. You see all the bees turn their heads, though, and you see her mouth, and it's easy to read. “Do stay,” it says. Get ready, and come back when you feel strong enough." },
          { text: "Hum your own tune, any tune, and walk away.", result: "It's a stupid song about a duck. It's the only thing that comes into your head. Behind you the great note wobbles, and one bee, right at the back, is heard to go “quack”. Get ready, and come back when you feel strong enough." },
        ] },
    ],
    reward: { xp: 355, shards: 17, items: ["potion", "aegis"], piece: "ozme_maul", best: ["amulet"] },
  },

  // Solo toca cuando la última misión ha dejado algo pendiente en el panal.
  m17_5: {
    code: "M17-X", hunt: true, title: "Why Not Stop?", kind: "Boss hunt", minutes: 15, after: ["m17_4"], bestAt: 9,
    about: "Go back to the Hollow Comb, and this time refuse.",
    intro: [`Hunter,

In Combwick the children have begun to hum it. Their mothers ask them to stop. “Why?” say the children, and smile.

You know who's singing, and you know what's under the wax. There is nothing to find out this time. Go from the gate to the Hollow Comb, and go in when you are ready.

If something was missing the last time, you can still look for it on the way. When you arrive, you will see a list of what helps you and what you don't have.

Take potions. Good luck. And whatever she offers you, remember to refuse.`,
      `Hunter,

In Combwick the children are doing it now. Their mothers tell them to stop something, and the children smile and say: “Why?”

You know who it is, and you know what is hiding inside all that wax, so there is nothing else to discover. Walk from the gate to the Hollow Comb, and go in when you feel ready.

If there was something that you didn't manage to do last time, you can still do it on the way. When you arrive, you will see a list of the things that will help you and the things that you don't have.

Take some potions with you. Good luck. She will make you a very nice offer. Remember to refuse it.`,
          `Hunter,

The children have taken it up now, in Combwick. Their mothers tell them to stop it. “Why?” say the children, and they smile.

You know who it is, and you know what she's got on under all that wax, so there's nothing left to be found out. Make your way from the gate to the Hollow Comb, and go in when you feel ready.

If there was anything you had to do without last time, it's still out there and worth a detour. When you arrive you'll see a list of what you have on your side and what you're missing.

Take potions. Good luck. She'll make you a very handsome offer. Do remember to refuse it.`],
    steps: [{ type: "lair", at: "hollow_comb", go: "Go into the Hollow Comb and refuse" }],
    reward: { xp: 320, shards: 17, items: ["potion", "amulet"] },
  },
};

// Sucesos de los puntos del cañón. Acertar da el premio; fallar cuesta algo de vida.
export const OZMERELL_EVENTS = [
  { title: "Stuck", prop: "ui_mistakes", prize: { shards: 3 },
    text: ["Your left boot is stuck to the ground. There's a sign: “IF STUCK, STOP PULLING.” Below: “THEN STOP TO THINK.” The resin is slowly coming up to your ankle.",
      "Your left boot is stuck in the sticky resin. Somebody has put up a sign: “If you are stuck, stop pulling. Then stop to think.” The resin is slowly climbing up your leg.",
          "Your left boot's stuck fast. Somebody's been good enough to put up a sign. “If stuck, stop pulling,” it says. “Then stop to think.” The resin's making its way, without any hurry, up your ankle."],
    question: "What do you do?",
    choices: [{ text: "Stop pulling, and think. (Take the foot out of the boot.)", ok: true, result: "The foot comes out. Then, without a foot in it, the boot comes out too, with a noise like a kiss. Under it are three shards. They belonged to somebody who went on pulling." },
      { text: "Pull harder.", ok: false, result: "Now it's both boots, and one hand, and you've lost some hair." },
      { text: "Shout for help.", ok: false, result: "Somebody comes to help you. He pulls. Now there are two of you." }] },
  { title: "A bee with a letter", prop: "ui_read", prize: { items: ["scroll"] },
    text: ["A small bee is flying round and round. She's carrying a scroll that's too big for her. “I forgot to stop,” she says every time she passes. “I forgot to stop. I forgot to stop.”",
      "A small bee is flying in circles with a letter that is much too big for her. “I have forgotten how to stop,” she says as she passes you. A moment later she passes again: “I have forgotten how to stop.”",
          "There's a small bee going round in circles with a scroll that's much too big for her. “I've forgotten how to stop,” she says as she comes past. And a moment later, as she comes past, “I've forgotten how to stop.”"],
    question: "How do you help her?",
    choices: [{ text: "Hold out your hat, so that she can land.", ok: true, result: "She lands. She sleeps for a minute, upside down. Then she looks at the scroll. “I don't remember who it was for,” she says. “Do you remember being somebody?” It turns out that you do." },
      { text: "Shout: “STOP!”", ok: false, result: "She stops. In the air. You're underneath, and so is the scroll, which has metal ends." },
      { text: "Run beside her.", ok: false, result: "After eleven circles you're both very tired, and one of you falls over a rock." }] },
  { title: "The honest jar", prop: "gold", prize: { items: ["potion"] },
    text: ["A jar of honey is standing on a stone, with a spoon. “TRY ONE,” says the label. In smaller letters: “YOU'LL REGRET EATING TWO.”",
      "Somebody has left a jar of honey and a spoon on a stone. “Please try one spoon,” says the label, and in smaller letters: “You will regret eating two.”",
          "Somebody's left a jar of honey on a stone, and a spoon with it. “Do try one,” says the label, and then, rather smaller, “You'll regret eating two.”"],
    question: "How many spoons do you have?",
    choices: [{ text: "One.", ok: true, result: "It's the best thing that has ever happened to your mouth. You put the lid on again. It's the hardest thing you've done today. Behind the jar there's a potion with a card: “FOR WHOEVER STOPS.”" },
      { text: "Two.", ok: false, result: "You don't regret eating the first. By the time you're regretting the second, you're lying down." },
      { text: "None. It's a trap.", ok: false, result: "The bear behind the stone has been waiting all morning for somebody to take the lid off. It is very disappointed in you." }] },
  { title: "The baroness's man", npc: "npc_candler", prize: { shards: 3 },
    text: ["Rufus Candler is trying to sell you a piece of amber with a fly in it. “A thousand years old!” he says. “I can't bear parting with it.” The fly sneezes.",
      "Rufus Candler wants to sell you a piece of amber with a fly inside. “It is a thousand years old,” he says. “It hurts me to sell it.” The fly sneezes.",
          "Rufus Candler would like to sell you some amber, with a fly in it. “A thousand years old, that is,” he says. “I can hardly bear to part with it.” The fly sneezes."],
    question: "What do you say?",
    choices: [{ text: "“I'd hate to make you suffer. Keep it.”", ok: true, result: "He looks at you with respect. “I'll remember not trying that again,” he says. “…To try,” he says. “NOT TO try.” He gives you three shards to stop telling people about the fly." },
      { text: "“I'll take it!”", ok: false, result: "It isn't amber. It's glue. It was fresh this morning. So was the fly." },
      { text: "“Liar!”", ok: false, result: "He's a broker. He has been called worse by his mother. The fly, however, is very sensitive, and it isn't really a fly. It's a wasp." }] },
];
