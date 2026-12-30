// Zona 6: The Soft Hollows of Sombergill (sin DOM). El formato está explicado en world-data.js.
// Un texto puede ser una frase o dos versiones: [fácil (A1-B1), completa (B2-C2)]. Las opciones escritas de las charlas también: { easy, full }.

const OTTOLINE = {
  name: "Ottoline Brack, surveyor", sprite: "npc_ottoline",
  persona: "Head of the surveyors at the Rope Lift. She makes the maps of the Hollows. Strict, quick, dry sense of humour. The tunnels have been changing places for a year, so she needs people who can describe a place exactly. She tests every new helper with the same object: the lamp on her desk, which is small, round, old, green and made of glass. She wants to hear its size or shape, its age or colour, and what it is made of. She does not accept words like nice, good or big. She corrects the order of adjectives: size, age, shape, colour, material.",
};
const HUMPHREY = {
  name: "Humphrey Tench, gardener", sprite: "npc_humphrey",
  persona: "He looks after the giant mushroom that holds up the roof of the cave above Tallowhatch. Slow, kind and worried. For three weeks thousands of fat white grubs have been eating its stalk. The holes are small, round and only near the ground. The grubs come up out of the floor at night, all from the Mole Roads. They never came before; they lived in the Grub Nursery and ate other things. He does not like killing anything, but the roof is above his house. He answers exactly what he is asked.",
};
const POTTLE = {
  name: "Mrs Pottle, who sells smells", sprite: "npc_pottle",
  persona: "She sells smells in jars at the Umbrella Market: baits, perfumes and some things that should not be opened. Elegant, deaf in one ear when it suits her. She has a big jar of grub bait and asks 9 rune shards for it. It is half empty and the lid does not close well, so the whole street smells of it. She lowers the price for a real reason, a clear offer, or a customer who is ready to leave. She never gives it away for free.",
};
const WILHELMINA = { name: "Wilhelmina Dross, nurse", sprite: "npc_dross" };
const MEREDITH = {
  name: "Meredith Crannock", sprite: "npc_meredith",
  persona: "She says that the patient with no memory is her sister Clara and wants to take her home today. She is lying: she wants the patient's notes, which are worth money. She saw her through the window this morning. Charming and vague. Asked what her sister looks like: tall, thin, dark-haired (true). Asked what she was wearing when she left a month ago: a long green coat with a big red patch on the elbow. Asked which hand she writes with: the right one. She gets nervous when asked for details.",
};
const PEG = {
  name: "A voice behind a door", sprite: "door",
  persona: "Old Peg, one of the people of Low Umber, whose village sank three months ago. They are alive: something keeps them warm and brings mushroom soup three times a day, but white roots hold the doors. It is extremely polite. At night it asks what other villages are like, and when somebody describes one well, it goes and takes it. It has nearly made a copy of Tallowhatch in the Soft Floor, with some mistakes. Shown a mistake, it gets confused and stops. She answers exactly what she is asked and is tired of soup.",
};

// ---------------------------------------------------------------- semijefes y boss
export const THRUMM = { name: "Sir Thrumm the Splendid", sprite: "boss_thrumm", trait: "tough" };
export const GNAW = { name: "Grandmother Gnaw", sprite: "boss_gnaw", trait: "armoured" };
const MAKEROOM = {
  name: "Old Makeroom", sprite: "boss_makeroom", hp: 335, atk: 26,
  phases: [{ at: 1, shell: 0.55 }, { at: 0.67, flood: 0.08, text: "Suddenly you are standing in Tallowhatch. Everything is there: the stairs, the lamps, the people. They smile, and they start to push you gently into a house.", dry: "Suddenly you are standing in Tallowhatch. But the door on the left is blue, and the real one is green. You say so, aloud, and the whole street falls like a curtain." }, { at: 0.34 }],
  floodText: "The walls of the false house close around you", stunText: "“That isn't what I wrote,” says Tamsin Reddle, behind it. It stops to correct itself.",
  rage: { at: 0.34, topics: [], text: "All the little windows in its body light up. “THERE IS PLENTY OF ROOM,” it says, very kindly, and opens its arms." },
  finishers: ["two adjectives in the right order (a small red door)", "what something is made of (made of, wooden…)", "“as… as” or “like” to compare"],
  mood: { grubs: { lead: { hp: 0.9 }, burn: { atk: 0.9 } } },
};

const FOES = {
  stalker: ["Fungal Stalker", "fungal_stalker"], deathcap: ["Deathcap Brute", "deathcap_brute", "tough"], dwarf: ["Deep Dwarf Renegade", "deep_dwarf", "armoured"], grub: ["Carrion Grub", "carrion_grub", "leech"],
  beetle: ["Boulder Beetle", "boulder_beetle", "armoured"], mimic: ["Mimic", "mimic", "fierce"], ooze: ["Acid Ooze", "acid_ooze", "leech"], miner: ["Infested Miner", "infested_miner", "tough"],
  elf: ["Pale Elf Outcast", "pale_elf", "fierce"], cavebat: ["Giant Cave Bat", "cave_bat", "fierce"],
};
const { stalker, deathcap, dwarf, grub, beetle, mimic, ooze, miner, elf, cavebat } = FOES;

export const GILL = {
  name: "The Soft Hollows of Sombergill", dungeon: "deep", level: 6, map: "img/world-gill.png", theme: "wild", start: "rope_lift",
  intro: "Caves without a sun, lit by mushrooms as tall as towers. For a year the floor has been getting softer and the paths have been changing places. Three villages have gone, and nobody heard anything.",
  points: {
    rope_lift: { name: "The Rope Lift", icon: "ui_home", x: 52, y: 91, text: "A wooden platform on four ropes, the only way down. The surveyors have their office here, full of maps with holes in them." },
    tallowhatch: { name: "Tallowhatch", icon: "door", x: 18.8, y: 83, text: "Small yellow houses made of wax, around one enormous mushroom. At night they all shine a little.",
      later: [["sprout", "home", "Small yellow houses made of wax, around one enormous mushroom. Next to the last house there is a new one, the size of a bucket, and its light is always on."], ["sprout", "pull", "Small yellow houses made of wax, under a roof that now stands on two hundred new wooden posts. Everybody has bumped into all of them."]] },
    umbrella_market: { name: "The Umbrella Market", icon: "shop", x: 47.7, y: 60.5, text: "A market under a red mushroom as wide as a square, where the falling spores can't reach the bread." },
    quiet_infirmary: { name: "The Quiet Infirmary", icon: "potion", x: 10, y: 56.5, text: "A white stone house where people whisper. The beds are full, and the windows are always closed." },
    lantern_orchard: { name: "The Lantern Orchard", icon: "ui_mistakes", x: 16.1, y: 35, daily: true, foes: [stalker, grub], text: "Rows of small mushrooms that give light. The village takes them home in baskets, like other people take bread." },
    grub_nursery: { name: "The Grub Nursery", icon: "ui_mistakes", x: 14.3, y: 13.5, daily: true, foes: [grub, beetle], text: "A warm cave full of eggs. The floor here is hard, the only hard floor for miles.",
      later: [["grubs", "lead", "A warm cave full of empty eggs. They have all gone down to the Soft Floor to have lunch, and lunch is lasting for weeks."]] },
    mole_roads: { name: "The Mole Roads", icon: "ui_mistakes", x: 84.6, y: 43, daily: true, foes: [beetle, ooze], text: "Round tunnels in all directions, with signs written by moles. Moles can't see, and it shows." },
    gill_stair: { name: "The Gill Stair", icon: "ui_mistakes", x: 84.6, y: 73.5, daily: true, foes: [stalker, miner], text: "A staircase that nobody built, between the thin walls of a dead mushroom." },
    spore_weir: { name: "The Spore Weir", icon: "ui_mistakes", x: 51, y: 31.3, daily: true, foes: [deathcap, ooze], text: "A wooden wall that holds back a river of green spores. It shines, it moves, and you shouldn't breathe near it." },
    low_umber: { name: "Low Umber", icon: "ui_mistakes", x: 88, y: 15, daily: true, foes: [miner, dwarf], text: "What is left of a village: one house, some steps, and the top of a chimney. There is smoke coming out of the chimney." },
    blank_gallery: { name: "The Blank Gallery", icon: "ui_mistakes", x: 30.5, y: 46, daily: true, foes: [mimic, cavebat, elf], text: "A wide, dark place. On every map there is a white hole here, with a surveyor's name next to it." },
    soft_floor: { name: "The Soft Floor", icon: "trap", over: "shrine", x: 53, y: 9, lair: true, text: "The lowest place in the Hollows. The ground is pale and warm, and it moves a little, like a chest when somebody is asleep.",
      later: [["sprout", "home", "The lowest place in the Hollows. The ground is hard now. Grass doesn't grow here, but it is thinking about it."], ["sprout", "pull", "The lowest place in the Hollows. There is only a round hole now, with wood across it, and it is quiet."]] },
    gill_fork: { name: "The Dripping Post", x: 52, y: 75.3, fork: true, text: "A post with four arrows. They are long, thin, old, white arrows, and somebody has corrected the order of the words." },
  },
  // Caminos: [de, a, puntos pequeños entre medias, trazado en píxeles del mapa de 384x512]. tools/paint_roads.py pinta los que no venían en el dibujo.
  roads: [
    ["rope_lift", "gill_fork", 0], ["gill_fork", "tallowhatch", 0, [[150, 388], [116, 408]]], ["gill_fork", "umbrella_market", 0], ["rope_lift", "gill_stair", 1, [[276, 450], [318, 428]]], ["gill_fork", "gill_stair", 1, [[262, 372], [282, 322], [316, 326]]],
    ["tallowhatch", "quiet_infirmary", 1, [[50, 352]]], ["quiet_infirmary", "blank_gallery", 0, [[78, 290], [102, 258]]], ["quiet_infirmary", "lantern_orchard", 0], ["blank_gallery", "umbrella_market", 0], ["blank_gallery", "lantern_orchard", 0],
    ["blank_gallery", "spore_weir", 0, [[158, 202]]], ["lantern_orchard", "grub_nursery", 1, [[30, 124]]], ["grub_nursery", "spore_weir", 1, [[100, 112], [146, 144]]],
    ["spore_weir", "soft_floor", 1, [[203, 100]]], ["spore_weir", "low_umber", 1, [[246, 164], [292, 124]]], ["umbrella_market", "mole_roads", 1, [[262, 266]]], ["mole_roads", "gill_stair", 1, [[318, 298]]], ["mole_roads", "spore_weir", 1, [[262, 200]]],
  ],
  quests: ["m06_1", "m06_2", "m06_3", "m06_4", "m06_5"],
  elites: [
    { ...THRUMM, at: "mole_roads", text: "A huge troll with a crown of bones is looking at himself in a small mirror. He is Sir Thrumm the Splendid, he owns this tunnel, and he has just seen you behind him, in the mirror. You can tell him that he looks very well and leave, or you can tell him the truth." },
    { ...GNAW, at: "grub_nursery", unless: ["grubs", "lead"], text: "Something as big as a cart is lying around the eggs. It is a very old grub, with a hard back and a great number of legs, and they call it Grandmother Gnaw. You can go out on tiptoe, or you can wake her up." },
  ],
  lair: { at: "soft_floor", after: "m06_4", foe: MAKEROOM, power: 1.3, go: "Go down to the Soft Floor",
    pending: "The floor is still moving under Sombergill, at",
    text: "The ground is as soft as bread. In front of you there is a street with small yellow houses, warm lights and people at the windows. It is Tallowhatch. But you have just come from Tallowhatch.",
    warning: "This fight is much harder than anything else in the Hollows, and almost nobody wins the first time. If you fall, you wake up in Vell.",
    prep: {
      vinegar: { effect: "shell", at: "umbrella_market", yes: "You have a jar of the black vinegar that makes roots soft: they won't protect it.", no: "Its roots are as hard as ropes. At the Umbrella Market they sell something for that.", again: "Look for the right jar", text: "Mrs Pottle has a shelf full of jars without labels. She will only show you the right one if you can describe things properly.", won: "“At last, somebody with a vocabulary,” says Mrs Pottle. She gives you the tall black one.", lost: "“You said ‘thing’ four times,” says Mrs Pottle, and she gives you a jar of jam." },
      truth: { effect: "flood", at: "tallowhatch", yes: "You know exactly what the real Tallowhatch looks like. The false one won't catch you.", no: "You don't remember what the real Tallowhatch looks like. The false one could catch you.", again: "Look at the village again", text: "Humphrey walks round the village with you. “Look well,” he says. “Then tell me what you have seen, and use the right words.”", won: "The green door, the bent chimney, the seventeen steps. You could draw it with your eyes closed.", lost: "“That was the chapel,” says Humphrey. “You called it a duck.”" },
      tamsin: { effect: "stun", when: ["blank", "tell"], yes: "Tamsin Reddle remembers what she wrote about the villages. When it gets angry, she will correct it, and it will lose a blow each time.", no: "The person who described the villages doesn't remember them any more. There is nothing to be done about that now." },
      grubs: { when: ["grubs", "lead"], yes: "The grubs have been eating its white threads for days: it is weaker.", no: "The grubs aren't eating its threads any more. But Humphrey has made you a coat from their wax, so it hits you less hard." },
    },
    end: { save: "sprout", npc: { name: "A very small mushroom", sprite: "fungal_stalker" },
      text: [`The giant falls down, very slowly, like a tent. One after another the doors in its body open, and people come out of them with soup bowls in their hands: three villages, all alive, and all very angry about the soup.

In the middle, where its heart was, there is one small mushroom. It is as big as your thumb.

“They planted me to hold up the roof,” it says. It has a very small voice now. “They said: ‘Make room for everyone.’ So I made room. I thought that people would like it. Am I in the way?”`,
      `The giant slowly goes down, like a tent when you take away the poles. One by one, the doors in its body open, and the people of three villages come out. All of them are alive, they are holding soup bowls and they are very angry.

Where the giant's heart was, there is now only one mushroom, as small as your thumb.

“People planted me to hold up the roof,” it says, in a tiny voice. “‘Make room for everyone,’ they told me. So I did. I went to get them, one after another, and I gave each of them a room. I thought that this was what they wanted.” It stops. “Am I in the way?”`,
          `The giant goes down slowly, like a tent with its poles taken out. One by one the doors in its body swing open, and out come the people of three villages, every last one of them alive, holding soup bowls and in a filthy temper.

Where its heart used to be there's a single mushroom, about the size of your thumb.

“They planted me to keep the roof up,” it says, in a voice to match. “‘Make room for everyone,’ they told me. So that's what I did. I went and fetched them, one after another, and gave them all a room. I thought it was what they'd wanted.” It hesitates. “Am I in the way?”`],
      question: "What do you do with it?",
      choices: [
        { id: "home", text: "Describe to it a small home of its own.", result: "“A small, round, warm place,” you say, “next to a yellow wax house, with a green door.” It listens to every word. “Only one room?” it asks. “Only one,” you say. It holds up the roof from there now, and it hasn't grown by a single finger. In the evenings, people stop to tell it what the weather is like upstairs.", gift: { shards: 6, items: ["amulet"] } },
        { id: "pull", text: "Pull it out, and hold up the roof with wood.", result: "It doesn't resist. It takes the three villages two weeks to put up two hundred posts, and everybody sings while they work, because nobody has to eat soup. The roof holds. Humphrey keeps the small mushroom in a jar on his window. It isn't alive, he says. But he has turned it to face the street.", gift: { shards: 12 } },
      ] },
  },
};

export const GILL_QUESTS = {
  m06_1: {
    code: "M06-1", bestAt: 6, title: "Here Be Adjectives", kind: "Map-making", minutes: 14,
    about: "Describe the caves that have changed places, so that the surveyors can draw a map that works.",
    intro: [`Hunter,

Today you are going down, not across. Under the high plains there are caves where the sun never comes, and people live there, between mushrooms as tall as towers. The place is called Sombergill.

For a year the paths there have been moving. You go to sleep next to a tunnel, and in the morning it is somewhere else. The old maps don't work any more, and people get lost.

Ottoline Brack draws the maps. She pays for every place that is well described. She doesn't pay for “a big cave”, because there are four hundred big caves.

You will find her at the Rope Lift. She will give you a small test first. Then she will send you to three places. Look at them well, choose your words, and come back with a map that people can trust.`,
      `Hunter,

Today you are going down under the ground. Beneath the high plains there are enormous caves that have never seen the sun, and people live there among mushrooms that are as tall as church towers. The place is called Sombergill.

For a year, nothing there has stayed in the same place. The tunnels move during the night, so the maps are useless, and some people who set out for the next village never arrive.

Ottoline Brack is in charge of the maps, and she pays for every place that somebody describes well. If you only say “a big cave”, you get nothing, because she already has hundreds of those.

Go and see her at the Rope Lift, the platform that goes down into the caves. She will want to see how well you can describe things before she sends you anywhere.`,
          `Hunter,

You're going down today rather than across. Beneath the high plains there are caverns that have never seen the sun, and people have made their homes there among mushrooms the height of church towers. It's called Sombergill.

For the past year nothing in it has stayed where it was put. Tunnels turn up in different places overnight. The maps are worthless, and people have begun to set out for the next village and not arrive.

Ottoline Brack, who is in charge of the maps, pays for every place that's properly described. “A big cave” earns you nothing at all: she has, by her own count, four hundred of them.

Report to her at the Rope Lift. She'll want to see what you can do before she sends you anywhere. After that it's a matter of keeping your eyes open, choosing your words, and bringing back something that people can find their way home by.`],
    steps: [
      { type: "talk", at: "rope_lift", npc: OTTOLINE, go: "Speak to Ottoline Brack at the Rope Lift",
        scene: "In the surveyors' room at the Rope Lift. Ottoline tests the player: they have to describe the lamp on her desk so exactly that somebody else could find it in a shop. The lamp is small, round, old, green and made of glass.",
        open: ["“Another one,” says Ottoline Brack, without looking up. “Let's see. There is a lamp on this desk. Describe it, so that my grandmother could find it in a shop. My grandmother is blind.”",
          "“Another helper,” says Ottoline Brack, who doesn't look up from her map. “Let's see what you can do. There is a lamp on this desk. Describe it to me so well that I could find it among a hundred others, in the dark.”",
          "“Another one,” says Ottoline Brack, without raising her eyes from the paper. “Well, let's see what you're made of. There's a lamp on this desk. Describe it to me as though I had to pick it out of a hundred others. In the dark.”"],
        goals: [
          { id: "shape", text: "Say how big it is or what shape it is", rule: "The player has mentioned the size or the shape of the lamp (small, little, round…)." },
          { id: "look", text: "Say how old it is or what colour it is", rule: "The player has mentioned the age or the colour of the lamp (old, green…)." },
          { id: "made", text: "Say what it is made of", rule: "The player has said what the lamp is made of (glass), or used the material as an adjective." },
        ],
        script: [
          { say: ["“Start with the size. People always forget the size.”", "“Start with its size and its shape. It is surprising how many people forget them.”",
          "“Size and shape to begin with. You'd be amazed how many people leave them out.”"], options: {
            easy: [
              { text: "“It's a small, round lamp.”", ok: true, why: "Size first, then shape: “small, round”." },
              { text: "“It's a round small lamp.”", ok: false, why: "The size goes before the shape: “a small, round lamp”." },
              { text: "“It's a lamp small and round.”", ok: false, why: "Adjectives go before the noun: “a small, round lamp”." }],
            mid: [
              { text: "“It's about the size of an apple, and it's round.”", ok: true, why: "“About the size of” compares with a thing that everybody knows." },
              { text: "“It's about the size than an apple, and it's round.”", ok: false, why: "We say “the size of”." },
              { text: "“It has about the size of an apple, and it's round.”", ok: false, why: "In English a thing “is” a size; it doesn't “have” it." }],
            full: [
              { text: "“It's about the size of an apple, and just as round.”", ok: true, why: "“About the size of”: a very exact way to be approximate." },
              { text: "“It's of the size like an apple, and equal of round.”", ok: false, why: "“It's the size of an apple, and just as round.”" },
              { text: "“It has the same size than an apple.”", ok: false, why: "“The same… as”, never “than”: “It's the same size as an apple.”" }] } },
          { say: ["“Good. And what does it look like?”", "“Better than most people. Go on. I have a whole shelf of round lamps.”",
          "“Better than most. Go on. I've a shelf full of round lamps.”"], options: {
            easy: [
              { text: "“It's an old green lamp.”", ok: true, why: "Age before colour: “old green”. And “an” before a vowel sound." },
              { text: "“It's a green old lamp.”", ok: false, why: "Age goes before colour: “an old green lamp”." },
              { text: "“It's a lamp of colour green.”", ok: false, why: "Just “a green lamp”: the colour is an adjective in English." }],
            mid: [
              { text: "“It's quite an old lamp, and it's dark green.”", ok: true, why: "“Quite an old lamp”: “quite” goes before “an”." },
              { text: "“It's a quite old lamp, and it's green dark.”", ok: false, why: "We say “dark green”: the word for the shade goes first." },
              { text: "“It's quite old lamp, and it's dark green.”", ok: false, why: "A singular thing needs “a” or “an”: “quite an old lamp”." }],
            full: [
              { text: "“It's a rather battered old thing, bottle green.”", ok: true, why: "Opinion, then age. “Bottle green”: a colour with a name that everybody can see." },
              { text: "“It's an old battered rather thing, green bottle.”", ok: false, why: "“A rather battered old thing”, and the colour is “bottle green”. A “green bottle” is a bottle." },
              { text: "“It's a thing old and battered enough, green as bottle.”", ok: false, why: "Adjectives go before the noun: “a rather battered old thing”." }] } },
          { say: ["“And if I drop it?”", "“And what would happen if I dropped it?”",
          "“And supposing I were to drop it?”"], options: {
            easy: [
              { text: "“It will break. It's made of glass.”", ok: true, why: "“Made of” + material." },
              { text: "“It will break. It's made with glass.”", ok: false, why: "For the material, “made of”: “It's made of glass.”" },
              { text: "“It will break. It's of glass.”", ok: false, why: "“Es de cristal” is “It's made of glass”, or “It's a glass lamp”." }],
            mid: [
              { text: "“It would break, because it is made of glass.”", ok: true, why: "“Made of” tells the material, and “would” fits an imaginary action." },
              { text: "“It would break, because it is made from of glass.”", ok: false, why: "Use only one preposition: “made of glass”." },
              { text: "“It will broke, because it is made of glass.”", ok: false, why: "After “will” or “would” we use the basic verb: “break”." }],
            full: [
              { text: "“Then you'd have a small, round, old, green, glass problem.”", ok: true, why: "Size, shape, age, colour, material: she almost smiles." },
              { text: "“Then you'd have a glass, green, old, round, small problem.”", ok: false, why: "Exactly the wrong way round! Size, shape, age, colour, material." },
              { text: "“Then you'd have a problem made in glass.”", ok: false, why: "“Made in” is for a place. For a material, “made of glass”." }] } },
        ],
        end: ["Ottoline looks up for the first time. “You'll do,” she says, and gives you a charcoal stick. “First, the Gill Stair. Somebody has left three marks there. Tell me which one shows the way. And if something moves, describe it later. Run first.”",
          "Ottoline looks at you for the first time. “You will do,” she says, and she gives you a charcoal stick to write with. “Try the Gill Stair first. There are three marks on the wall there, and only one of them is useful. If something moves, run first. You can describe it to me later.”",
          "Ottoline looks up for the first time. “You'll do,” she says, and holds out a charcoal stick. “Try the Gill Stair to begin with. There are three marks on the wall there, and only one of them means anything. If something moves, run first. You can describe it to me afterwards.”"],
        fail: "“‘A nice lamp’,” repeats Ottoline. “My grandmother has bought a chair. Again.”" },
      { type: "read", at: "gill_stair", title: "Three marks on the wall", prop: "ui_match", go: "Find the right mark on the Gill Stair",
        text: [`Last year's surveyor wrote this note:

“The right way is next to a small white circle. It is made of old paint, not chalk. It is lower than my knee.”

There are three marks on the wall:
MARK 1: a large white circle, as high as your face.
MARK 2: a small white circle, near the floor. Your finger doesn't take the colour off.
MARK 3: a small white circle, near the floor. Your finger comes away white.`,
        `A surveyor, a person who makes maps, has left a note for you here. It was written last year.

“You need the small white circle that is lower than your knee. It is made of old paint and not of chalk. Somebody has been copying my marks as a joke.”

There are three marks on the wall. The first one is a white circle at the height of your nose, and it is as big as a plate. The second one is very low: it is small and white, and it doesn't come off when you rub it. The third one is next to it. It is also small and white, but it leaves white powder on your finger.`,
          `Last year's surveyor has left you a note:

“You want the small white circle, below knee height. Old paint, mind, and not chalk: some joker has been copying my marks.”

There are three marks on the wall. The first is a white circle about level with your nose, and as wide as a dinner plate. The second you only find by kneeling: a small thing, white, and it doesn't come off however hard you rub. The third is right beside it, just as small and just as white, and leaves your fingertip looking as if you'd been baking.`],
        question: "Which mark shows the way?",
        choices: [
          { text: "Mark 2.", ok: true, result: "Small, white, low, and made of paint. You write it on your card, in that order. While you are writing, somebody comes and stands behind you, very politely." },
          { text: "Mark 1.", ok: false, result: "It is large and much too high. The right one was the second: small, white, low, and made of paint. You write it on your card. While you are writing, somebody comes and stands behind you, very politely." },
          { text: "Mark 3.", ok: false, result: "It comes off on your finger: it is chalk, a joke. The right one was the second, made of paint. You write it on your card. While you are writing, somebody comes and stands behind you, very politely." },
        ] },
      { type: "fight", at: "gill_stair", foes: [stalker], go: "Turn round", text: "It is a tall, thin, grey mushroom with legs. It has been walking behind you since the lift, and each time you looked round it was a plant.", won: "It falls into a neat pile of dust. You write on your card: “Tall, thin, grey, unfriendly.” Next: the measurements at the Spore Weir." },
      { type: "read", at: "spore_weir", title: "Two years, two measurements", prop: "ui_read", go: "Check the old measurements at the Spore Weir",
        text: [`There is a wooden board on the weir with numbers on it:

LAST YEAR: from the weir to the Mole Roads, 300 steps. To Low Umber, 400 steps. To Tallowhatch, 900 steps.
THIS YEAR: to the Mole Roads, 300 steps. To Low Umber, you can't get there: the floor has gone down. To Tallowhatch, 700 steps.

Nobody has moved the weir.`,
        `The distances from here are painted on a board, with a column for each year.

Last year: to the Mole Roads, 300 steps. To Low Umber, 400. To Tallowhatch, 900.
This year: to the Mole Roads, 300, the same as before. To Low Umber: crossed out, with the words “too soft to walk on”. To Tallowhatch, 700.

A weir is a low wall that holds back water, or here, a river of green spores, the dust that mushrooms make. This one is fixed to the rock, so it has not moved.`,
          `Distances are painted on a board at the end of the weir, one column to a year:

Last year. To the Mole Roads, three hundred paces. To Low Umber, four hundred. To Tallowhatch, nine hundred.
This year. To the Mole Roads, three hundred, as before. Low Umber: crossed out, and beside it, “too soft to walk on”. To Tallowhatch, seven hundred.

You check the weir. It's bolted to the rock, and it's exactly where it has always been.`],
        question: "What has changed?",
        choices: [
          { text: "The ground between here and Tallowhatch has got shorter.", ok: true, result: "Two hundred steps have disappeared, as if somebody were pulling the village closer. You don't like that at all. You write it down exactly as it is. The last place is the Blank Gallery." },
          { text: "The weir has moved nearer to the Mole Roads.", ok: false, result: "The Mole Roads are still at 300 steps, and the weir hasn't moved. It is Tallowhatch: two hundred steps have disappeared, as if somebody were pulling the village closer. You write it down. The last place is the Blank Gallery." },
          { text: "Nothing: last year's surveyor counted badly.", ok: false, result: "Then why has Low Umber gone down? Tallowhatch is two hundred steps closer, as if somebody were pulling it. You write it down exactly as it is. The last place is the Blank Gallery." },
        ] },
      { type: "fight", at: "blank_gallery", foes: [mimic], go: "Explore the Blank Gallery", text: "It is a wide, dark, empty place, except for one thing: a small, square, old, wooden box, with a gold lock. It is exactly the kind of box that you would like to find. You notice that it has a tongue.", won: "The box closes for the last time. Behind it, your lamp lights up the wall, and the wall isn't empty." },
      { type: "choose", at: "blank_gallery", save: "map", go: "Look at the wall of the Blank Gallery", title: "The wall", prop: "mural",
        text: [`Somebody has drawn villages on the wall, with white threads that grow out of the rock. There are four of them.

Next to each village there are words. You know those words: they are the descriptions from the surveyors' old cards. “A small, round, wooden door.” “Seventeen narrow steps.”

Three of the drawings are finished. Those are the three villages that have disappeared.

The fourth is Tallowhatch. It isn't finished. It needs one more thing: how to get there. And that is exactly what you have written on your card.`,
        `The wall is covered with pictures of villages, which are made of thin white threads that grow out of the rock. There are four pictures.

Next to each one there are words, and you have seen them before: they are exactly the words that the surveyors write on their cards. “A small, round, wooden door.” “Seventeen narrow steps, and the ninth one is loose.”

Three of the pictures are finished. These are the three villages that have disappeared.

The fourth picture is Tallowhatch, and it is almost finished. Only one detail is missing: the way in. You have it in your pocket, in your own writing.`,
          `The wall is covered with villages, picked out in fine white threads that seem to be growing out of the rock itself. There are four of them.

Beside each one there's writing, and you've read it before: it's word for word what the surveyors have been putting on their cards. “A small, round, wooden door.” “Seventeen narrow steps, the ninth of them loose.”

Three of the pictures are complete. They are the three villages that are no longer there.

The fourth is Tallowhatch, and it's all but finished. There's only one detail missing, which is the way in. You happen to have it in your pocket, in your own handwriting.`],
        question: "What do you hand in to Ottoline?",
        choices: [
          { id: "full", text: "The complete map. People need it.", result: "Ottoline reads your cards twice. “Excellent,” she says. It is a word that she uses once a year. She pays you for every line. That night, somewhere far below, something reads them too.", gift: { shards: 5 } },
          { id: "blank", text: "The map, with a hole where Tallowhatch is. And you explain why.", result: "Ottoline looks at the hole for a long time. Then she looks at the drawing that you have made of the wall, and she stops being angry. “This is the most honest hole that I have ever seen,” she says, and she signs it. In Tallowhatch they hear about it before dinner.", gift: { items: ["scroll"] } },
        ] },
    ],
    epilogueOn: "map",
    epilogue: { full: "For a week nobody gets lost in Sombergill. It is an excellent map. It is on every wall, and that includes the wrong ones.", blank: "The new map has a white hole in it, and a line in small letters: “Here is a village. Ask us in person.”" },
    reward: { xp: 125, shards: 4, items: ["potion", "scroll"], piece: "gill_boots", best: ["aegis"] },
  },

  m06_2: {
    code: "M06-2", bestAt: 5, title: "Something Is Eating the Ceiling", kind: "Plague", minutes: 14,
    about: "Thousands of grubs are eating the mushroom that holds up the roof of Tallowhatch. Stop them.",
    intro: [`Hunter,

In the caves of Sombergill there is a village called Tallowhatch. All its houses stand around one enormous mushroom. That mushroom is important: it holds up the roof of the cave.

Something is eating it. Thousands of fat white grubs come at night, and in the morning there are new holes. If the mushroom falls, the roof will fall too, and then the village will find out what the sky looks like.

Humphrey Tench, the gardener, has asked for help. He is a quiet man, and he doesn't ask twice.

Speak to him in Tallowhatch. Ask him what the holes look like, where the grubs come from, and when they began. Then find their nest.`,
      `Hunter,

In the caves of Sombergill there is a village called Tallowhatch, which is built around one enormous mushroom. The mushroom is very important, because it holds up the roof of the cave.

Something is eating it. Every night thousands of fat white grubs, which are young insects, come to eat the bottom of the mushroom, and every morning there are more holes. If it falls, the roof will fall with it.

The gardener of the village, Humphrey Tench, has asked for help. He is not a man who complains easily, so I think that this is serious.

Go and see him. Find out what the holes are like, where the grubs come from and when it started. After that, somebody will have to visit their nest.`,
          `Hunter,

Down in the caverns of Sombergill there's a village by the name of Tallowhatch, built round the foot of a single enormous mushroom. It isn't there for decoration. That mushroom is what keeps the roof up.

And something is eating it. Fat white grubs, by the thousand, every night, and every morning there are more holes than there were. Should it come down, the roof will come with it, and Tallowhatch will get its first ever look at the sky.

The gardener, a man called Humphrey Tench, has sent for help. He isn't the sort to make a fuss, which is why I'm taking it seriously.

Go and see him in the village. Find out what the damage looks like, where the grubs are coming from and when it all began. After that, somebody's going to have to pay a visit to the nest.`],
    steps: [
      { type: "talk", at: "tallowhatch", npc: HUMPHREY, go: "Speak to Humphrey Tench in Tallowhatch",
        scene: "At the foot of the giant mushroom of Tallowhatch, full of small holes. The player has come to stop the grubs and has to ask Humphrey about them.",
        open: ["Humphrey Tench has his ear against the giant mushroom. “Listen,” he says. You listen. It sounds like a hundred people eating toast. “Ask me what you want. I'll keep listening.”",
          "Humphrey Tench, the gardener, is holding his ear against the giant mushroom. “Listen,” he says. It sounds like a hundred people who are eating toast. “Ask me what you want to know, but please don't lean on it.”",
          "Humphrey Tench is standing with one ear pressed to the giant mushroom. “Have a listen,” he says. It sounds like a hundred people eating toast. “Ask me whatever you need to. Only don't lean on it.”"],
        goals: [
          { id: "holes", text: "Ask what the holes or the grubs look like", rule: "The player has asked what the holes or the grubs look like, or how big they are." },
          { id: "from", text: "Ask where they come from", rule: "The player has asked where the grubs come from or in which direction they go." },
          { id: "before", text: "Ask if this has happened before", rule: "The player has asked when it began, whether it happened before, or what the grubs used to eat." },
        ],
        script: [
          { say: ["“There are thousands. I counted until two hundred, and then I cried a bit.”", "“There are thousands of them. I counted two hundred, and then I had to sit down.”",
          "“Thousands of them. I'd got as far as two hundred before I had to go and sit down.”"], options: {
            easy: [
              { text: "“What do they look like?”", ok: true, why: "“What… look like?” asks for a description." },
              { text: "“How do they look like?”", ok: false, why: "“What do they look like?” “How” doesn't go with “like”." },
              { text: "“What are they looking?”", ok: false, why: "For a description: “What do they look like?”" }],
            mid: [
              { text: "“Can you tell me what they look like?”", ok: true, why: "Inside a question, the order is normal: “what they look like”." },
              { text: "“Can you tell me what do they look like?”", ok: false, why: "After “Can you tell me” we don't use “do”." },
              { text: "“Can you tell me how they look like?”", ok: false, why: "We say “what… like” or “how they look”, not both." }],
            full: [
              { text: "“What sort of size are we talking about?”", ok: true, why: "Very natural: “what sort of” + noun." },
              { text: "“Of what size are we speaking about them?”", ok: false, why: "One preposition is enough: “What size are we talking about?”" },
              { text: "“How much big are they?”", ok: false, why: "“How big are they?” “How much” goes with nouns that you can't count." }] } },
          { say: ["“Fat, white and as long as my thumb. They make small round holes, only near the ground.”", "“They are fat and white, and as long as my thumb. They make neat little round holes, but only near the ground. They never touch anything that is higher than my knee.”",
          "“Fat white things, long as my thumb. Neat little round holes they make, and only ever low down. They've not touched anything above my knee.”"], options: {
            easy: [
              { text: "“Where do they come from?”", ok: true, why: "The preposition goes at the end: “Where… from?”" },
              { text: "“From where come they?”", ok: false, why: "The question needs “do”: “Where do they come from?”" },
              { text: "“Where do they come of?”", ok: false, why: "Origin takes “from”: “Where do they come from?”" }],
            mid: [
              { text: "“Do you know which direction they come from?”", ok: true, why: "“Come from” + place or direction, with the normal order." },
              { text: "“Do you know from which direction do they come?”", ok: false, why: "Inside a question we don't use “do”." },
              { text: "“Do you know which direction they are come from?”", ok: false, why: "“Come” is not passive: “they come from”." }],
            full: [
              { text: "“Do they all turn up from the same direction?”", ok: true, why: "“Turn up”: to arrive, often when nobody wants you to." },
              { text: "“Do they all turn out of the same direction?”", ok: false, why: "“Turn up” is to appear; “turn out” is to end in a certain way. And “from” a direction." },
              { text: "“Are they coming all since the same direction?”", ok: false, why: "“Since” is for time. A place takes “from”: “from the same direction”." }] } },
          { say: ["“From the Mole Roads. Always from there, at night.”", "“All of them come from the Mole Roads, the tunnels that the moles made, as soon as it gets dark. They come straight up out of the floor.”",
          "“From the Mole Roads, the lot of them, as soon as the lamps go down. Straight out of the floor.”"], options: {
            easy: [
              { text: "“Did they use to come before?”", ok: true, why: "“Used to” for past habits. In a question, “did… use to”, without the -d." },
              { text: "“Did they used to come before?”", ok: false, why: "After “did”, “use to”, without the -d." },
              { text: "“They used come before?”", ok: false, why: "“Did they use to come before?”: the question needs “did”, and “to”." }],
            mid: [
              { text: "“Did they use to come here before this?”", ok: true, why: "After “did” we write “use to”, without “d”." },
              { text: "“Did they used to come here before this?”", ok: false, why: "After “did” the form is “use to”." },
              { text: "“Were they use to come here before this?”", ok: false, why: "For past habits we say “Did they use to…?”" }],
            full: [
              { text: "“What did they live on before they took a liking to this?”", ok: true, why: "“Live on” a food, and “take a liking to” something: to start to like it." },
              { text: "“Of what did they live before they took liking of this?”", ok: false, why: "“Live on” a food, and “take a liking to”: “What did they live on…?”" },
              { text: "“What were they used to eat before?”", ok: false, why: "“Used to” for a past habit: “What did they use to eat?”" }] } },
        ],
        end: ["“Never,” says Humphrey. “They lived in the Grub Nursery, a long way away. They ate something else, down there. I don't know why they have changed.” He gives you a little book. “This is my guide. Look at the ones in the Lantern Orchard first. Not all of them are bad.”",
          "“Never,” says Humphrey. “They always stayed in the Grub Nursery, the warm cave where they lay their eggs, and they ate something that was there. I don't know why they have come here.” He gives you a small old book. “This is my guide to grubs. Go to the Lantern Orchard first, and be gentle, because not all of them are bad.”",
          "“Never,” says Humphrey. “They kept to themselves, up in the Grub Nursery. Lived off something or other down there. What's brought them here I couldn't tell you.” He hands you a small, well-thumbed book. “My guide. Try the Lantern Orchard first, and go easy. They're not all troublemakers.”"],
        fail: "“I can't hear you,” says Humphrey. “They've started on the pudding. What did you want to know?”" },
      { type: "read", at: "lantern_orchard", title: "Humphrey's guide to grubs", prop: "ui_read", go: "Compare the grubs in the Lantern Orchard with the guide",
        text: [`THREE GRUBS OF SOMBERGILL
THE SHINING GRUB: small, thin, green. Eats dust. A friend of the gardener.
THE BUTTER GRUB: big, fat, yellow. Eats old leaves. It bites only if you sit on it.
THE CARRION GRUB: big, fat, white. It eats the long, thin, white threads that grow under the floor. It lives only where there are a lot of them. If there are too many threads, they squeeze its eggs, and it has to leave.

In the orchard you find hundreds of big, fat, white grubs. They are all going the same way, and they look frightened.`,
        `Humphrey's guide says:

“The shining grub is small, thin and green. It eats dust, and it helps gardeners.
The butter grub is big, fat and yellow. It eats dead leaves, and it only bites if you sit on it.
The carrion grub is big, fat and white. It eats the long white threads that grow under the floor, and it is always found near them. However, if there are too many threads, they break its eggs, so the whole family has to move away.”

There are hundreds of big, fat, white grubs in the orchard. All of them are going in the same direction, and they look frightened.`,
          `From Humphrey's guide:

“The shining grub. Small, slender, green. Lives on dust, and is the gardener's friend.
The butter grub. A large, plump, yellow creature that lives on dead leaves. Bites only when sat upon.
The carrion grub. Large, plump and white. It feeds on the long, thin, sticky, white threads that run beneath the floor, and is never found without them. Where the threads grow too thick, however, they crush its eggs, and the whole family has no choice but to move out.”

There are several hundred of them in the orchard, large, plump and white. They're all heading in the same direction, and if a grub can look frightened, they do.`],
        question: "Why have the grubs left their nest?",
        choices: [
          { text: "Because there are too many white threads there now.", ok: true, result: "They aren't attacking anybody: they are running away. Something under the floor is growing too fast. Still, the roof won't wait. You need bait to make them follow you, and Mrs Pottle sells it at the Umbrella Market." },
          { text: "Because there is nothing left to eat there.", ok: false, result: "They eat the white threads, and there are too many of those, not too few! The threads squeeze their eggs. So they are running away from something. Still, the roof won't wait. You need bait, and Mrs Pottle sells it at the Umbrella Market." },
          { text: "Because they prefer mushrooms.", ok: false, result: "The guide says that they eat white threads. But when there are too many, the threads squeeze their eggs. So they are running away from something. Still, the roof won't wait. You need bait, and Mrs Pottle sells it at the Umbrella Market." },
        ] },
      { type: "talk", at: "umbrella_market", npc: POTTLE, go: "Buy bait from Mrs Pottle at the Umbrella Market", price: 9, lowest: 3,
        scene: "At Mrs Pottle's stall, among jars of smells. The player needs a jar of grub bait. The asking price is 9 rune shards. The jar is half empty and its lid doesn't close, so the whole street smells.",
        open: ["“Grub bait?” says Mrs Pottle, with a flower in front of her nose. “A classic. It smells of old cheese, wet dog and love. Nine shards.”",
          "“You want bait for grubs?” says Mrs Pottle, who sells smells in jars. Bait is something that makes an animal come to you. “This one smells of old cheese and wet dog. For you, nine shards.”",
          "“Grub bait, is it?” says Mrs Pottle, from behind a flower. “A classic. Notes of old cheese and wet dog, with just a hint of romance. To you, nine shards.”"],
        goals: [
          { id: "flaw", text: "Say what is wrong with the jar", rule: "The player has said that the jar is half empty, that it doesn't close, that it smells too much, or given another reason why it is worth less." },
          { id: "offer", text: "Make a clear offer", rule: "The player has proposed a specific price or a specific exchange." },
          { id: "walk", text: "Be ready to leave, politely", rule: "The player has politely shown that they may leave, buy it from somebody else, or leave her with the smell." },
        ],
        script: [
          { say: "“Nine shards, my dear. It is a big, beautiful jar.”", options: [
            { text: "“It's a big, old, half-empty jar.”", ok: true, why: "Size, age, and then the detail that hurts. The order is perfect." },
            { text: "“It's a jar big and half empty.”", ok: false, why: "Adjectives go before the noun: “a big, half-empty jar”." },
            { text: "“It's an old big jar and is medium empty.”", ok: false, why: "Size before age: “a big old jar”. And “medio vacío” is “half empty”." }] },
          { say: "“Half full, my dear! Six, then. What would you say?”", price: 6, no: "“Half full, my dear! {price} shards. What would you say?”", options: [
            { text: "“I'd say three. The lid doesn't even close.”", ok: true, why: "“I'd say” answers “would”, and there is a number and a reason in it." },
            { text: "“I'll say three. The lid doesn't close even.”", ok: false, why: "She asked with “would”: “I'd say three.” And “even” goes before the verb: “doesn't even close”." },
            { text: "“I say you that it's too much.”", ok: false, why: "“I'd say (that)…”: “say” doesn't take the person like that. And give her a number!" }] },
          { say: "“Three! For a smell like this? Five.”", price: 5, no: "“A smell like this is priceless. {price} shards.”", options: [
            { text: "“Then I'll leave it here, next to your lunch.”", ok: true, why: "“I'll” for a decision now. Polite, and very cruel." },
            { text: "“Then I let it here, next to your lunch.”", ok: false, why: "“Dejar” something in a place is “leave”: “I'll leave it here.”" },
            { text: "“Then I'll pay nine, no problem.”", ok: false, why: "She had already come down to five! Try leaving her alone with the jar." }] },
        ],
        close: { say: "“Next to my… No! Three shards, and please walk quickly.”", price: 3, no: "“{price} shards, and please walk quickly.”" },
        end: ["You take the jar. People step aside for you, all along the street. The grubs in the orchard turn their heads, all at the same time. Their nest is at the end of the Mole Roads.",
          "You take the jar, and everybody moves out of your way. In the orchard, hundreds of grubs turn their heads at the same time. The way to their nest goes through the Mole Roads.",
          "You pick up the jar, and the crowd parts before you like the sea. Over in the orchard several hundred grubs turn their heads as one. The way to their nest is through the Mole Roads."],
        fail: "“Nine shards,” says Mrs Pottle, and she sprays you with something purple. “You needed that,” she adds." },
      { type: "fight", at: "mole_roads", foes: [beetle], go: "Follow the trail through the Mole Roads", text: "There is a big, round, grey, stone ball in the tunnel. It is an odd place for a ball. It starts to roll towards you, slowly at first. You see now that it has legs, folded inside.", won: "The beetle rolls away down the wrong tunnel, and you can hear it for a long time. Here the floor is full of white threads, as thick as fingers. You walk between them to the nest." },
      { type: "choose", at: "grub_nursery", save: "grubs", go: "Go to the nest in the Grub Nursery", title: "The nest", prop: "ui_mistakes",
        text: [`The Grub Nursery is warm and full of eggs. White threads are coming through the walls, and they have already broken half of the eggs. In the middle there is something very big, very old and very tired. It has put its body around the last eggs, to protect them.

You have a lamp, so you could burn the nest. The village would be safe, and it would be quick.

You also have the bait. You could lead the grubs down to the Soft Floor, where there are more white threads than anywhere else. They would have food for years. But it is a long way, and Humphrey wanted it finished today.`,
        `The Grub Nursery is warm, and there are eggs everywhere. White threads are pushing in through the walls, and half of the eggs are already broken. In the middle there is an enormous, very old and very tired grub, which is curled around the eggs that are left.

You have a lamp, and everything here would burn. It would all be finished in a minute, and Tallowhatch would be safe.

However, you also have the bait. The grubs would follow it anywhere, for example down to the Soft Floor, where there are white threads everywhere. They would have food for years. It would take all night, though.`,
          `It's warm in the Grub Nursery, and there are eggs as far as your lamp reaches. White threads are forcing their way in through the walls, and half the eggs have been crushed already. In the midst of it all lies something very large, very old and dead tired, curled round the ones that are left.

You have a lamp, and there's nothing in here that wouldn't burn. It would all be over in a minute, and Tallowhatch could sleep.

Then again, you have the bait. They'd follow it anywhere, including down to the Soft Floor, which is said to be nothing but threads from one end to the other. It would keep them fed for years. It would also take all night, and what Humphrey asked for was an end to it.`],
        question: "What do you do?",
        choices: [
          { id: "lead", text: "Open the jar and lead them down to the Soft Floor.", result: "It is the strangest walk of your life. Two thousand grubs follow you in a line, and the old one goes last, carrying the eggs. When they see the white threads, they stop, and then there is a sound like a very big party that has just seen the buffet." },
          { id: "burn", text: "Burn the nest.", result: "You take the lamp off your belt. The old one opens her eyes. She looks at the lamp, and she understands. Then she gets up, and she keeps getting up for quite a long time." },
        ] },
      { at: "grub_nursery", on: "grubs", by: {
        lead: { skip: true },
        burn: { type: "fight", elite: GNAW, go: "Face Grandmother Gnaw", text: "Grandmother Gnaw is as big as a cart, and she is between you and her eggs. She doesn't make a sound. It would be easier if she did.",
          won: "It is done. The nest burns with a yellow light, and it smells of candles. In Tallowhatch nobody hears any more toast. Humphrey thanks you. Then he asks if the old one was there, and you say yes, and he doesn't ask anything else.",
          flee: { text: "Put out the lamp and open the jar", set: { grubs: "lead" }, result: "You blow out the lamp and open the jar. She smells it. For a moment nobody moves. Then she picks up her eggs, one by one, and follows you down to the Soft Floor with two thousand others." } },
      } },
    ],
    epilogueOn: "grubs",
    epilogue: { lead: "The holes in the big mushroom are closing. Humphrey says that he would have preferred something quicker. Then he asks you, quietly, if the old one got there safely.", burn: "The holes in the big mushroom are closing. Under the floor, where nobody is eating them now, the white threads are growing a little faster." },
    reward: { xp: 145, shards: 5, items: ["aegis", "potion"], piece: "gill_bracers", best: ["scroll"] },
  },

  m06_3: {
    code: "M06-3", bestAt: 6, title: "The Patient Called Blank", kind: "Mystery", minutes: 14,
    about: "A patient has lost her memory, and two strangers say that they know her. Find out who she is.",
    intro: [`Hunter,

In the Quiet Infirmary of Sombergill there is a patient without a name. Somebody found her a month ago near the Spore Weir. She doesn't remember who she is, where she lives or what she does. The nurses call her Blank.

Now two people say that they know her. A woman called Meredith Crannock says: “She is my sister.” A man called Albie Moss says: “She is a thief.” They can't both be right, and perhaps neither of them is.

The nurse, Wilhelmina Dross, won't let anybody take the patient away until she knows the truth.

Go to the infirmary first. Look at the patient well, and read what the nurse has written about her. After that, let the others talk, and compare every detail.`,
      `Hunter,

There is a patient in the Quiet Infirmary, the house for sick people in Sombergill, who has no name. A month ago she was found next to the Spore Weir. She was healthy, but she did not remember who she was or where she lived. The nurses call her Blank.

Now two people say that they know her. A woman called Meredith Crannock says that she is her sister, and a man called Albie Moss says that she is a thief. Perhaps neither of them is telling the truth.

Wilhelmina Dross, the head nurse, will not let anybody take her away until she knows what is true.

Go to the infirmary first, look carefully at the patient and read the nurse's notes. Then let the others talk. People who are lying often make mistakes with small details.`,
          `Hunter,

There's a patient in the Quiet Infirmary, down in Sombergill, who hasn't got a name. She was found a month ago near the Spore Weir, in perfect health, and with no idea who she was, where she lived or how she'd got there. For want of anything better, the nurses call her Blank.

All of a sudden she's become popular. One Meredith Crannock says she's her long-lost sister. One Albie Moss says she's a thief. It's hard to see how they could both be right, and entirely possible that neither of them is.

The nurse in charge, Wilhelmina Dross, has no intention of handing her over to anybody until she knows what's what.

Go to the infirmary first, take a good look at the patient, and read the nurse's notes. After that, let the others talk. People who are lying tend to get the small things wrong.`],
    steps: [
      { type: "read", at: "quiet_infirmary", title: "The nurse's notes", npc: WILHELMINA, go: "Visit the patient at the Quiet Infirmary",
        text: [`The patient is sitting by the window. She smiles at you. “Do we know each other?” she asks. The nurse gives you her notes:

PATIENT: a tall, thin woman, about forty, with short dark hair.
HANDS: blue ink on the LEFT hand. She holds the spoon with her left hand too.
CLOTHES: a long, green, canvas coat. There was a hole in the elbow. YESTERDAY EVENING I closed it with a red patch.
SHE CARRIED: nothing. Her pockets were empty, except for a very clean charcoal stick.`,
        `The patient is sitting next to the window, and she seems happy to see you. “Have we met before?” she asks. The nurse gives you her notes:

Patient: a tall, thin woman with dark hair, about forty years old.
Hands: there is blue ink on her left hand that does not come off. She eats with the same hand.
Clothes: a long green coat of good quality, with a hole at one elbow. I did not like to see the hole, so last night I put a red patch on it.
Things that she had with her: only one charcoal stick for writing, which was very sharp.`,
          `The patient is sitting by the window, and seems pleased to see you. “Have we met?” she asks. It isn't a joke. The nurse passes you her notes:

Patient. A tall, slim, dark-haired woman of about forty.
Hands. There's blue ink on the left one that no soap will shift. Eats with the same hand.
Clothing. A long green canvas coat, good quality, worn through at one elbow. I couldn't bear to look at it any longer, and put a red patch on it last night.
Belongings. None whatsoever, apart from one charcoal stick, beautifully sharpened.`],
        question: "Which detail did nobody know a month ago?",
        choices: [
          { text: "The red patch.", ok: true, result: "The nurse put it there yesterday evening. So a person who last saw her a month ago can't know about it. You keep that detail in your pocket, like a small knife. Meredith Crannock is staying in Tallowhatch." },
          { text: "The blue ink on her hand.", ok: false, result: "The ink was there when they found her. But the red patch is from yesterday evening! A person who last saw her a month ago can't know about it. You keep that detail in your pocket. Meredith Crannock is staying in Tallowhatch." },
          { text: "The green coat.", ok: false, result: "She was wearing the coat when they found her. But the red patch is from yesterday evening! A person who last saw her a month ago can't know about it. You keep that detail in your pocket. Meredith Crannock is staying in Tallowhatch." },
        ] },
      { type: "talk", at: "tallowhatch", npc: MEREDITH, go: "Speak to Meredith Crannock in Tallowhatch",
        scene: "In the only inn of Tallowhatch. Meredith says that the patient is her sister Clara, who disappeared a month ago. The player wants to find out if it is true and has to ask for details.",
        open: ["“My poor sister!” says Meredith Crannock. She has a handkerchief, and it is completely dry. “Ask me anything. Then I'll take her home. Today.”",
          "“My poor sister!” says Meredith Crannock, and she touches her dry eyes with a cloth. “Ask me anything you like. I only want to take her home, today if possible.”",
          "“My poor, dear sister!” says Meredith Crannock, dabbing at her eyes with a perfectly dry handkerchief. “Ask me anything you like. I only want to get her home. Today, if at all possible.”"],
        goals: [
          { id: "looks", text: "Ask what her sister looks like", rule: "The player has asked what the sister looks like: height, hair, age and so on." },
          { id: "coat", text: "Ask what she was wearing when she left", rule: "The player has asked about the sister's clothes or coat." },
          { id: "hand", text: "Ask about a habit, for example which hand she writes with", rule: "The player has asked which hand she uses, what her job is, or about another habit or personal detail." },
        ],
        script: [
          { say: ["“Poor Clara! What do you want to know?”", "“Poor Clara. What would you like to know first?”",
          "“Poor Clara. Where would you like me to begin?”"], options: {
            easy: [
              { text: "“What does your sister look like?”", ok: true, why: "“What… look like?” for the appearance." },
              { text: "“How is your sister?”", ok: false, why: "That asks about her health! For the appearance: “What does she look like?”" },
              { text: "“What does your sister like?”", ok: false, why: "That asks what she enjoys! For the appearance: “What does she look like?”" }],
            mid: [
              { text: "“Can you describe what your sister looks like?”", ok: true, why: "“What somebody looks like” asks about appearance." },
              { text: "“Can you describe how your sister looks like?”", ok: false, why: "We say “what she looks like”, not “how… like”." },
              { text: "“Can you describe what does your sister look like?”", ok: false, why: "Inside a question we don't use “does”." }],
            full: [
              { text: "“How would you describe her to somebody who'd never seen her?”", ok: true, why: "“Who'd never seen her”: past perfect after “would”. And there is no escape from it." },
              { text: "“How would you describe her to somebody who hasn't never seen her?”", ok: false, why: "Only one negative: “who has never seen her”." },
              { text: "“How would you describe to somebody her?”", ok: false, why: "The object goes right after the verb: “describe her to somebody”." }] } },
          { say: ["“Tall, thin, with short dark hair.”", "“She is tall and thin, with short dark hair. Everybody says that she is very good-looking.”",
          "“Tall, slim, with short dark hair. Rather striking, everybody says so.”"], options: {
            easy: [
              { text: "“What was she wearing when she left?”", ok: true, why: "“Wear” for clothes, and past continuous: at that moment." },
              { text: "“What was she carrying when she left?”", ok: false, why: "“Carry” is for bags. For clothes: “What was she wearing?”" },
              { text: "“What did she wearing when she left?”", ok: false, why: "“What was she wearing…?”: “be” + -ing." }],
            mid: [
              { text: "“What was she wearing on the day when she disappeared?”", ok: true, why: "“Was wearing” describes her clothes at that moment." },
              { text: "“What was she wear on the day when she disappeared?”", ok: false, why: "After “was” we need the “-ing” form." },
              { text: "“What did she wearing on the day when she disappeared?”", ok: false, why: "With “-ing” we use “was”, not “did”." }],
            full: [
              { text: "“And what did she have on the day she disappeared?”", ok: true, why: "“Have on” clothes: to be wearing them." },
              { text: "“And how was she dressed of, the day she disappeared?”", ok: false, why: "“How was she dressed?”, with no preposition at the end." },
              { text: "“And what clothes was she putting the day she disappeared?”", ok: false, why: "“Put on” is the action. For the state: “What was she wearing?”" }] } },
          { say: ["“Her long green coat! With the big red patch on the elbow. I put that patch there myself.”", "“That horrible long green coat, with the big red patch on the elbow. I sewed the patch on for her myself.”",
          "“Oh, that dreadful green coat, the long one, with the big red patch on the elbow. I sewed it on for her myself.”"], options: {
            easy: [
              { text: "“Which hand does she write with?”", ok: true, why: "“Which” for a choice of two, and the preposition at the end." },
              { text: "“With which hand she writes?”", ok: false, why: "The question needs “does”: “Which hand does she write with?”" },
              { text: "“What hand does she write?”", ok: false, why: "You write “with” a hand: “Which hand does she write with?”" }],
            mid: [
              { text: "“She writes with her right hand, doesn't she?”", ok: true, why: "A positive sentence has a negative question at the end." },
              { text: "“She writes with her right hand, isn't she?”", ok: false, why: "With “writes” the question tag uses “does”." },
              { text: "“She writes with her right hand, does she not she?”", ok: false, why: "The tag is short: “doesn't she?”" }],
            full: [
              { text: "“She's right-handed, I take it?”", ok: true, why: "“I take it”: I suppose. A trap, with very good manners." },
              { text: "“She's right-hand, I take?”", ok: false, why: "The adjective is “right-handed”, and the phrase is “I take it”." },
              { text: "“She writes by the right, isn't it?”", ok: false, why: "“She writes with her right hand, doesn't she?”" }] } },
        ],
        end: ["“Yes, yes, the right one, like everybody,” says Meredith. The patch is from yesterday, and the patient is left-handed. You write down both things. “You've been a great help,” you say, and it is true. The other stranger, Albie Moss, has a stall at the Umbrella Market.",
          "“Of course she does. Doesn't everybody?” says Meredith. That is two mistakes. The red patch is only one day old, and the patient writes with her left hand. “You have helped me very much,” you say, and you mean it. The other person, Albie Moss, has a stall at the Umbrella Market.",
          "“Of course she is. Isn't everybody?” says Meredith. That makes two. The patch is one day old, and the patient is left-handed. “You've been extremely helpful,” you tell her, and you mean it. The other one, Albie Moss, keeps a stall at the Umbrella Market."],
        fail: "“How sweet of you to worry,” says Meredith. “If there is nothing else, I'll go and get my sister.”" },
      { type: "read", at: "umbrella_market", title: "Albie's sales book", npc: { name: "Albie Moss, spore seller", sprite: "npc_albie" }, go: "Look at Albie Moss's sales book at the Umbrella Market",
        text: [`“She's a thief!” says Albie Moss. “She took my best spores!” You ask to see his sales book. He doesn't want to show it to you. This is the page from a month ago:

FORGETCAP, one dose. It makes you forget everything.
BUYER: a tall, thin, left-handed woman in a long, green coat.
SHE ASKED: “How much do I need to forget everything I know about villages?”
SHE PAID: 8 shards. PAID, thank you.

Albie looks at his shoes. “It isn't legal to sell it,” he says. “So I thought… if she is a thief, it isn't my fault.”`,
        `“That woman robbed me!” says Albie Moss, the man who sells spores. However, he does not want to show you his sales book. This is the page from a month ago:

Forgetcap, a mushroom that makes people forget: one dose. Sold to a tall, thin, left-handed woman in a long green coat. She asked exactly how much she needed to forget everything that she knew about villages, “and also my own name, to be safe”. Eight shards. She paid, and she said thank you.

“It is not really legal to sell forgetcap,” says Albie quietly. “So I thought that if she had stolen it, it wouldn't be my fault.”`,
          `“Robbed me blind, she did!” says Albie Moss. “My best spores!” He's noticeably less keen on your seeing his sales book. The page for a month ago reads:

Forgetcap, one dose, measured. Customer a tall, slim, left-handed woman in a long green canvas coat. Wished to know exactly how much it would take to forget everything she knew about villages, “and preferably my own name, to be on the safe side”. Eight shards. Paid in full, and said thank you, which is more than most.

Albie studies his shoes. “It's not strictly speaking legal, forgetcap,” he mutters. “So I thought, if she'd pinched it, that wouldn't be my fault, would it?”`],
        question: "What did the patient do?",
        choices: [
          { text: "She bought something to lose her memory on purpose.", ok: true, result: "She paid for it, and she asked for the exact dose. Nobody attacked her: she wanted to forget. But what does a person know about villages that is so terrible? Somebody found her near the Spore Weir." },
          { text: "She stole spores from Albie.", ok: false, result: "“Paid, thank you.” Albie is lying, because he isn't allowed to sell it. She bought it to forget, on purpose! But what does a person know about villages that is so terrible? Somebody found her near the Spore Weir." },
          { text: "She lost her memory in an accident.", ok: false, result: "She asked for the exact dose, and she paid for it. She wanted to forget, on purpose! But what does a person know about villages that is so terrible? Somebody found her near the Spore Weir." },
        ] },
      { type: "fight", at: "spore_weir", foes: [ooze], go: "Search the place where they found her, at the Spore Weir", text: "Under the weir there is a big, wet, green, shining thing with bones inside. It has been eating everything that falls from above. It has just finished a boot, and it is looking at yours.", won: "It breaks into small green drops, and they roll away in all directions. Among the bones there is a flat metal box, closed with wax. On the lid, in blue ink: “PROPERTY OF T. REDDLE, SURVEYOR. If I ask for this, please don't give it to me.”" },
      { type: "read", at: "low_umber", title: "The metal box", prop: "ui_read", go: "Compare the box with what is left of Low Umber",
        text: [`Inside the box there are cards in blue ink. Each card describes a village, and the descriptions are perfect.

LOW UMBER: “A small, low, stone village. Nine houses. The third door is round.”
You look up. There is one house left. Its door is round.
There are cards for the other two villages that have disappeared.
There is a fourth card, for Tallowhatch. Somebody has torn it in half.

On the back of the last one: “Each time I describe a village well, it disappears. Something is reading my cards. I can't stop knowing them. I have to forget. TAMSIN.”`,
        `Inside the box there are many cards written in blue ink. Each one describes a village, and the descriptions are excellent.

“Low Umber. A small stone village with nine houses. The third one has a round door that sticks when it rains.” You look up. Only one house is left, and it has a round door.

Two other cards describe the other villages that have disappeared. The fourth card, about Tallowhatch, has been torn in half.

On the back of the last card there are a few lines: “It takes them after I describe them. All three, each one in the same week. Something is reading what I write. I can burn the cards, but I can't burn what I know. There is only one way. T.R.”`,
          `Inside there's a stack of cards in blue ink, each of them describing a village, and doing it beautifully.

“Low Umber. A small, squat, stone-built village of nine houses, the third with a round door that sticks in wet weather.” You look up. One house is all that's left. Its door is round.

The two below it are for the other villages that have gone. The fourth, for Tallowhatch, has been torn down the middle.

There are a few lines on the back of the last one: “It takes them once I've described them. All three, and each time within the week. Something's reading over my shoulder. I could burn the cards, but I can't burn what I know. There's only one thing for it. T.R.”`],
        question: "Who is the patient, and why did she forget?",
        choices: [
          { text: "Tamsin Reddle. She did it to protect the villages.", ok: true, result: "She is a surveyor, and the best of all. Something under the floor was using her descriptions to find the villages, so she burned the only copy that she couldn't burn: her own memory. Nobody has ever done anything braver with a mushroom." },
          { text: "Clara Crannock. She was running away from her sister.", ok: false, result: "Meredith invented Clara: she wants the cards, because they are worth money. The box says “T. Reddle, surveyor”. Something was using her descriptions to find the villages, so she made herself forget them, to protect Tallowhatch." },
          { text: "Tamsin Reddle. She was hiding from the guards.", ok: false, result: "It is Tamsin, but nobody was looking for her. Something was using her descriptions to find the villages, so she made herself forget them, to protect Tallowhatch." },
        ] },
      { type: "choose", at: "quiet_infirmary", save: "blank", go: "Go back to the patient at the Quiet Infirmary", npc: { name: "The patient", sprite: "npc_tamsin" },
        text: [`The patient is where you left her, by the window. She sees the box.

“Is it mine?” she asks. “I dream about a box. In the dream I'm frightened of it.”

If you tell her everything, she can remember, and she knows better than anyone how that thing under the floor works. But she paid a lot to forget it, and she asked in writing not to have the box again.

“I'm happy here,” she says. “I'm learning the names of the mushrooms. But I would like to know if I was a good person.”`,
        `She is still sitting next to the window, and she looks straight at the box.

“Is that mine?” she asks. “I often dream about a box, and in the dream I don't want to open it.”

If you give it to her, she will remember everything, and she knows more than anybody about the thing under the floor. However, she tried very hard to forget it, and she wrote that nobody should give her the box.

“I'm quite happy now,” she says. “I am learning the names of all the mushrooms. I would only like to know if I was a good person.”`,
          `She's where you left her, by the window, and her eyes go straight to the box.

“Is that mine?” she asks. “I keep dreaming about a box. In the dream I don't want to open it.”

If you tell her, it'll come back. She knows more than anybody alive about the way that thing under the floor thinks. On the other hand, she went to some trouble to stop knowing it, and she couldn't have put it more plainly: please don't give it to me.

“I'm quite happy, you know,” she says. “I'm learning the names of all the mushrooms. The only thing I'd like to be sure of is whether I was a good person.”`],
        question: "What do you do?",
        choices: [
          { id: "tell", text: "Tell her everything, and give her the box.", result: "She reads the cards one after another, and you can see her come back, like somebody walking up a staircase. At the end she is crying, and she is also sharpening the charcoal stick. “It has my words,” says Tamsin Reddle. “But I know where I made mistakes. When you go down there, I'm going with you.”", gift: { items: ["scroll"] } },
          { id: "leave", text: "“You were a very good person.” And you keep the box.", result: "“Oh, good,” she says, and she looks out of the window again. The nurse gives her a new name that afternoon: she chooses it herself, from the book of mushrooms. Before you go, she gives you a small old compass that was in the lining of her coat. “I don't know what it's for,” she says. “But you look like somebody who gets lost.”", gift: { items: ["amulet"] } },
        ] },
    ],
    reward: { xp: 165, shards: 6, items: ["scroll", "amulet"], piece: "gill_ring", best: ["potion"] },
  },

  m06_4: {
    code: "M06-4", bestAt: 6, title: "Mind the Floor", kind: "The missing villages", minutes: 15, after: ["m06_1", "m06_2", "m06_3"],
    about: "Three villages have disappeared, and Tallowhatch is next. Find out what is taking them.",
    intro: [`Hunter,

It is time to talk about the floor.

Three villages of Sombergill have gone in one year: houses, people, dogs, everything. Nobody heard a noise. In the morning there was only soft, pale ground.

Yesterday the ground in Tallowhatch became soft. The people are packing, but there are two hundred of them, and only one lift. They need a few more days, and I don't think that they have them.

So somebody must go down and look at what is under the floor.

Go to Tallowhatch first. Learn the village by heart: every door, every step. The surveyors say that it may save your life, and they can't explain why. After that, go down through the Gill Stair to Low Umber. Its chimney is still smoking.`,
      `Hunter,

Now we have to talk about the floor.

In one year, three villages have disappeared from Sombergill, with their houses, their people and their dogs. Nobody heard anything. One morning people woke up, and where their neighbours had lived there was only soft, pale, warm ground.

Since yesterday the ground in Tallowhatch has been soft too. People are packing, but there are two hundred of them and only one lift, so it will take days. I don't think that they have days.

Somebody has to go and see what is down there. Start in Tallowhatch and learn every door and every step of it. Then go down the Gill Stair to Low Umber, the last village that disappeared. People say that there is still smoke coming out of one chimney.`,
          `Hunter,

The time has come to discuss the floor.

In the space of a year three villages have vanished from Sombergill: houses, people, dogs and all. There was never a sound. People simply got up one morning, and where the neighbours had been there was a stretch of soft, pale, slightly warm ground.

Since yesterday the ground in Tallowhatch has been soft. They're packing as fast as they can, but it's two hundred people and one lift, and it'll take days. My feeling is that they haven't got days.

Somebody will have to go and see what's down there.

Start in Tallowhatch, and learn it by heart, every door and every step. The surveyors insist on it, and get rather pale when you ask them why. From there it's down by the Gill Stair to Low Umber. I'm told that the chimney's still smoking.`],
    steps: [
      { type: "read", at: "tallowhatch", flag: "truth", title: "The village, exactly as it is", npc: { name: "Humphrey Tench, gardener", sprite: "npc_humphrey" }, go: "Learn Tallowhatch by heart with Humphrey",
        text: [`Humphrey walks round the village with you, and he talks all the time.

“This is the baker's: a small, square, yellow house with a GREEN door. The chapel has a tall, thin, bent chimney. There are SEVENTEEN steps up to the bell. The bell is small and made of copper.”

You walk round it once more. Then he stops. “Close your eyes,” he says. “Somebody has painted a picture of our village. I'm going to tell you what is in it.”`,
        `Humphrey walks around the village with you and talks all the time.

“That is the baker's house. It is small, square and yellow like the others, but it is the only one with a green door. That is the chapel, the little church, with the tall bent chimney, which has been like that since my grandfather's time. There are seventeen steps up to the bell, and be careful with the ninth one. It is only a small copper bell.”

You walk round again. Then he stops. “Now close your eyes,” he says. “Imagine that somebody has made a copy of the village. I will tell you what is in the copy, and you tell me what is wrong.”`,
          `Humphrey takes you round the village, and doesn't stop talking for a second.

“Baker's. Small, square, yellow, like the rest, but it's the only one with a green door. That there's the chapel, with the tall crooked chimney, it's been leaning like that since my grandfather's day. Seventeen steps up to the bell, and mind the ninth. It's just a little copper bell, but we're fond of it.”

You go round a second time. Then he stops. “Now shut your eyes,” he says. “Say somebody had made a copy of all this. I'll tell you what's in it, and you tell me what's wrong.”`],
        question: "Which part of the picture is false?",
        choices: [
          { text: "“A small, square house with a blue door.”", ok: true, result: "The baker's door is green! “Good,” says Humphrey. “Now you could find us in the dark.” He looks at the ground, which moves a little under his boots. “You may have to.”" },
          { text: "“A tall, thin, bent chimney on the chapel.”", ok: false, result: "That is right: it has been like that since his grandfather's time. The false one is the blue door, because the baker's is green. Humphrey shakes his head. “You can come and look again,” he says. “If we're still here.”" },
          { text: "“Seventeen steps, and a small copper bell.”", ok: false, result: "That is right, both the steps and the bell. The false one is the blue door, because the baker's is green. Humphrey shakes his head. “You can come and look again,” he says. “If we're still here.”" },
        ] },
      { type: "read", at: "umbrella_market", flag: "vinegar", title: "Three jars", npc: { name: "Mrs Pottle, who sells smells", sprite: "npc_pottle" }, go: "Find something against roots at the Umbrella Market",
        text: [`“You want the vinegar for roots,” says Mrs Pottle. “It is one of these three. My cat has eaten the labels, but I remember it well: it's in a tall, thin, black, glass jar.”

JAR 1: a short, fat, black jar. Glass.
JAR 2: a tall, thin, black jar. It is made of clay.
JAR 3: a tall, thin, black jar. You can see the light through it.`,
        `“You need the black vinegar that makes roots soft,” says Mrs Pottle. “It is in one of these jars, but my cat has pulled off the labels. I remember that the jar is tall, thin, black and made of glass, because that vinegar would destroy any other jar.”

All three jars are black. The first one is short and fat. The second one is tall and thin, and it makes a dull sound when you touch it. The third one is also tall and thin, and when you hold it up, you can see the light of your lamp through it.`,
          `“You'll be wanting the root vinegar,” says Mrs Pottle. “It's one of these. The cat's had the labels, but I never forget a jar. Tall, slim, black, and glass. I wouldn't put it in anything else, it eats through clay in a week.”

They're all black. The first is as broad as it's long. The second is tall and elegant, and gives a dull knock when you tap it. The third is just as tall and just as elegant, and when you hold it up, there's a faint glow of lamplight on the other side.`],
        question: "Which jar do you take?",
        choices: [
          { text: "The third one.", ok: true, result: "Tall, thin, black, and the light goes through it: glass. Mrs Pottle puts one drop on a piece of root, and it becomes as soft as butter. “Don't drink it,” she says. “My second husband did.”" },
          { text: "The second one.", ok: false, result: "It is made of clay. Inside there is fish soup, and it has been there for a long time. By the time you have stopped coughing, Mrs Pottle has closed the stall. You can come back for the right one." },
          { text: "The first one.", ok: false, result: "It is short and fat! Inside there is a very strong perfume, and now you smell like somebody's aunt. Mrs Pottle has closed the stall. You can come back for the right one." },
        ] },
      { type: "fight", at: "gill_stair", foes: [miner], go: "Go down the Gill Stair", text: "The steps are as soft as cake. A miner is coming up with his lamp in his hand. He walks well, for a man who has been dead since the spring. Long, thin, orange mushrooms are growing where his eyes were, and they turn towards you.", won: "He sits down on the step, and the lamp goes out. You close the mushrooms, because he hasn't got any eyes to close. Below you there is a light: the chimney of Low Umber." },
      { type: "talk", at: "low_umber", npc: PEG, go: "Knock at the door of Low Umber",
        scene: "In front of the last house of Low Umber, half under the ground. White roots hold the round door closed. Somebody inside has heard the player. The player has to ask what happened, how the people are, and how that thing can be beaten.",
        open: ["You knock at the round door. “If it's soup, we don't want any!” shouts a voice from inside. You say that it isn't soup. There is a silence. “A person!” says the voice.",
          "You knock on the round door. “If you have brought more soup, you can take it away!” shouts an old voice inside. You say that you have not brought soup. There is a long silence. “Oh my goodness,” says the voice. “It's a person.”",
          "You knock on the round door. “If that's more soup, you can take it away again!” shouts an old voice inside. You explain that it isn't. There's a stunned silence. “Good heavens,” says the voice. “It's a person.”"],
        goals: [
          { id: "well", text: "Ask how they are", rule: "The player has asked whether the people are all right, alive, hurt or how many they are." },
          { id: "what", text: "Ask what it is like, the thing that took them", rule: "The player has asked what took them, what it is like, what it looks like or what it wants." },
          { id: "weak", text: "Ask how to stop it", rule: "The player has asked how it can be stopped, what it is afraid of, or what its weak point is." },
        ],
        script: [
          { say: ["“I'm Peg. Who are you? Never mind. Talk to me!”", "“My name is Peg. I don't care what your name is. Just keep talking to me.”",
          "“Peg's my name. I don't care what yours is, just keep talking.”"], options: {
            easy: [
              { text: "“Is everybody all right in there?”", ok: true, why: "“Everybody” is singular in English: “is everybody…?”" },
              { text: "“Are everybody all right in there?”", ok: false, why: "“Everybody” takes a singular verb: “Is everybody all right?”" },
              { text: "“Is all the world right in there?”", ok: false, why: "“Todo el mundo” is “everybody”." }],
            mid: [
              { text: "“Is everybody all right in there?”", ok: true, why: "“Everybody” takes a singular verb: “is”." },
              { text: "“Are everybody all right in there?”", ok: false, why: "“Everybody” is singular: “Is everybody…?”" },
              { text: "“Is all the peoples all right in there?”", ok: false, why: "“People” is already plural, and it has no “s” here." }],
            full: [
              { text: "“Are you all in one piece?”", ok: true, why: "“In one piece”: not hurt. Friendly, and just right for a door." },
              { text: "“Are you all of a piece?”", ok: false, why: "The idiom is “in one piece”." },
              { text: "“Is there someone of you hurted?”", ok: false, why: "“Is any of you hurt?” The participle of “hurt” is “hurt”." }] } },
          { say: ["“We are fine! All forty of us. It's warm, it's dry, and there's mushroom soup three times a day. It's horrible.”", "“We are fine, all forty of us. We are warm and dry, and we get mushroom soup three times a day. I would rather be eaten.”",
          "“Right as rain, all forty of us. Warm, dry, and mushroom soup three times a day. I'd sooner have been eaten.”"], options: {
            easy: [
              { text: "“What is it like, the thing that took you?”", ok: true, why: "“What is it like?” asks for a general description." },
              { text: "“How is it, the thing that took you?”", ok: false, why: "That asks about its health. For a description: “What is it like?”" },
              { text: "“What does it like, the thing that took you?”", ok: false, why: "That asks about its tastes! “What is it like?”, with “be”." }],
            mid: [
              { text: "“What kind of creature is it that took you?”", ok: true, why: "“What kind of” asks about the type of thing." },
              { text: "“What kind of creature is it who did took you?”", ok: false, why: "For a simple past we don't add “did”: “that took”." },
              { text: "“What kind creature is it that took you?”", ok: false, why: "The phrase is “what kind of”." }],
            full: [
              { text: "“What kind of a creature are we dealing with?”", ok: true, why: "“Deal with” a problem or a person: a calm way to ask a terrible question." },
              { text: "“What kind of a creature are we treating with?”", ok: false, why: "“Tratar con” is “deal with”." },
              { text: "“Which class of creature is it about?”", ok: false, why: "“What kind of creature is it?” “Clase” is “kind” here." }] } },
          { say: ["“Big, old, soft and very polite. At night it asks us what other villages are like. When somebody tells it, it goes and gets them.”", "“It is enormous, very old and soft all over, and it is extremely polite. At night it asks us about other villages. If you describe one to it, that is the next village that it takes.”",
          "“Huge, ancient, soft all over, and the manners of a bishop. It asks us about other villages of a night. And if you tell it, that's the next one it fetches.”"], options: {
            easy: [
              { text: "“How can I stop it?”", ok: true, why: "Four words, and exactly what you need to know." },
              { text: "“How can I to stop it?”", ok: false, why: "After “can”, no “to”: “How can I stop it?”" },
              { text: "“How I can stop it?”", ok: false, why: "In a question, “can” goes before the subject: “How can I stop it?”" }],
            mid: [
              { text: "“Have you noticed anything that it can't stand?”", ok: true, why: "“Can't stand” means that something really bothers you." },
              { text: "“Have you noticed anything that it can't to stand?”", ok: false, why: "After “can't” we use the verb without “to”." },
              { text: "“Have you notice anything that it can't stand?”", ok: false, why: "After “have” we use the past participle: “noticed”." }],
            full: [
              { text: "“Has it got any weaknesses you've noticed?”", ok: true, why: "“You've noticed”, without “that”: natural and short." },
              { text: "“Has it got any weakness what you've noticed?”", ok: false, why: "After a noun, “that” or nothing, never “what”." },
              { text: "“Does it have some weak that you notice?”", ok: false, why: "The noun is “weakness”: “Does it have any weaknesses…?”" }] } },
        ],
        end: ["“It hates mistakes,” says Peg. “It's making a copy of Tallowhatch, down in the Soft Floor. When we tell it that something is wrong, it stops and thinks for hours. So find the mistakes, and tell it! And, hunter: when you get us out, bring some cheese.”",
          "“It can't stand making mistakes,” says Peg. “At the moment it is down on the Soft Floor, building its own Tallowhatch. When we tell it that something is wrong, it stops and worries about it for hours. So find its mistakes and tell it. And, my dear, when you come back for us, bring some cheese.”",
          "“It can't bear to get things wrong,” says Peg. “It's down on the Soft Floor this minute, making itself a Tallowhatch. If ever we tell it there's something not quite right, it stops dead, and frets about it for hours. So that's what I'd do. Find the mistakes, and tell it. And, dear? When you come back for us, bring cheese.”"],
        fail: "“Is this about the soup?” shouts the voice. “Ask me something, before it comes back!”" },
      { type: "choose", at: "soft_floor", go: "Go to the Soft Floor", title: "A small yellow village", prop: "lantern",
        text: [`The ground is so soft that you leave no noise. In front of you there are lights.

It is Tallowhatch. There is the chapel, and there is the baker's house. People are standing at the windows, and they are all waving, with the same hand, at the same speed.

“Come in,” they say, together. “It is a yellow small nice house. There is a wooden old little bed. Come in.”

Behind the houses something moves. You thought that it was the wall of the cave. It has windows in it, with real lights, and behind one of them a man is holding a soup bowl and looking at you without any hope.`,
        `The ground is as soft as bread, and your feet make no noise. In front of you there are lights.

It is Tallowhatch. There is the chapel, and there is the baker's house. There are people at every window, and all of them are waving with the same hand at the same time.

“Please come in,” they say together. “It is a yellow small lovely house. It has a wooden old little bed. Please come in.”

Behind the roofs something moves. You thought that it was the wall of the cave, but it has windows too. The light in these windows is real, and a man with a bowl of soup is looking at you from one of them.`,
          `The ground gives beneath you like bread, and your steps make no sound at all. Up ahead there are lights.

It's Tallowhatch. There's the chapel, there's the baker's. People are standing at every window, and all of them are waving, with the same hand and in perfect time.

“Do come in,” they say, as one. “It is a yellow small lovely house. It has a wooden old little bed. Do come in.”

Behind the rooftops something shifts. You had taken it for the wall of the cavern. It has windows, too, only the light in these is real, and at one of them stands a man with a bowl of soup, looking at you as if he'd long since stopped expecting anything.`],
        question: "You have found what takes the villages. What now?",
        choices: [
          { text: "“No, thank you. I've got a house.”", result: "“Oh,” they all say. “What is it like?” You don't answer that. You walk back the way you came, and the lights go out behind you, one by one, politely. You know what it is now. Get ready, and come back when you feel strong enough." },
          { text: "“Your adjectives are in the wrong order.”", result: "Everything stops: the hands, the lights, the ground. “ARE THEY?” says something enormous, very worried. You use the time to leave. You know what it is now. Get ready, and come back when you feel strong enough." },
        ] },
    ],
    reward: { xp: 245, shards: 10, items: ["potion", "aegis"], piece: "gill_mantle", best: ["amulet"] },
  },

  // Solo toca cuando la última misión ha dejado algo pendiente en el fondo.
  m06_5: {
    code: "M06-X", hunt: true, title: "Room for One More", kind: "Boss hunt", minutes: 15, after: ["m06_4"], bestAt: 9,
    about: "Go back to the Soft Floor and bring three villages home.",
    intro: [`Hunter,

You have already seen what lives under Sombergill. It is still down there, three villages are still inside, and the floor of Tallowhatch is getting softer.

There is nothing to find out this time. Go from the lift down to the Soft Floor, and go in when you are ready.

If something was missing the last time, you can still look for it on the way. When you arrive, you will see a list of what helps you and what you don't have.

Take potions. Good luck.`,
      `Hunter,

You have already met what lives under Sombergill, so I don't need to describe it. It is still there, three villages are still inside it, and in Tallowhatch the tables have started to lean.

This time there is nothing to investigate. Go from the lift down to the Soft Floor, and go in when you feel ready.

If there was something that you didn't manage to do last time, you can still do it on the way. When you arrive, you will see a list of the things that will help you and the things that you don't have.

Take some potions with you, and good luck.`,
          `Hunter,

You've already met what lives under Sombergill, so I'll spare you the description, and in the circumstances I think that's wise. It's still down there, three villages are still inside it, and in Tallowhatch the tables have begun to lean.

There's nothing left to find out. Make your way down from the lift to the Soft Floor, and go in when you feel ready.

If there was anything you had to do without last time, it's still out there and worth a detour. When you arrive you'll see a list of what you have on your side and what you're missing.

Take potions. And good luck.`],
    steps: [{ type: "lair", at: "soft_floor", go: "Go to the Soft Floor and free the villages" }],
    reward: { xp: 210, shards: 9, items: ["potion", "amulet"] },
  },
};

// Sucesos de los puntos de las cavernas. Acertar da el premio; fallar cuesta algo de vida.
export const GILL_EVENTS = [
  { title: "The lost hat", npc: "npc_humphrey", prize: { shards: 3 },
    text: ["A man has lost his hat. “It is small, old, round and brown,” he says. There are three hats on a stone: a big brown one, a small round red one, and a small round brown one with a hole.",
      "A man has lost his hat. “It's a little round brown thing,” he says, “and it is very old.” There are three hats on a stone: a very big brown one, a small round red one, and a small round brown one with a hole in it.",
          "A man has lost his hat. “Little round brown thing,” he says, “seen better days.” Three hats are lying on a stone: a brown one you could sleep in, a neat little round one in red, and a little round brown one with a hole in it."],
    question: "Which one is his?",
    choices: [{ text: "The small, round, brown one with a hole.", ok: true, result: "“That's my girl!” says the man, and he kisses it. There were three shards inside. “She keeps my savings,” he explains, and he gives them to you." },
      { text: "The big brown one.", ok: false, result: "It isn't small, and it isn't a hat. It is somebody who was asleep." },
      { text: "The small red one.", ok: false, result: "It is the right shape but the wrong colour. It is also a mushroom, and it doesn't like to be picked up." }] },
  { title: "Two mushrooms", prop: "ui_read", prize: { items: ["potion"] },
    text: ["A sign says: “The tall, thin, white one is good for you. The short, fat, white one was good for my uncle. We miss him.”",
      "There is a sign: “The tall thin white mushrooms are very good for you. My uncle always preferred the short fat white ones. We still keep a chair for him.”",
          "A sign reads: “The tall slender white ones will do you a power of good. My uncle always swore by the short fat white ones. We still set a place for him.”"],
    question: "Which one do you eat?",
    choices: [{ text: "The tall, thin one.", ok: true, result: "It tastes of lemon and good news. You put the rest of it in a bottle." },
      { text: "The short, fat one.", ok: false, result: "You understand now what happened to the uncle. Luckily you only took a small bite." },
      { text: "Half of each.", ok: false, result: "Half of you feels wonderful." }] },
  { title: "The blind mole", npc: "npc_mole", prize: { items: ["scroll"] },
    text: ["A mole with a small table stops you. “I collect words,” it says. “Tell me what your lamp is like. But I can't see, so don't tell me the colour!”",
      "A mole is sitting at a small table in the middle of the path. “I collect descriptions,” it says. Moles cannot see. “Tell me about your lamp. You can leave out the colour, because it is no use to me.”",
          "A mole has set up a small table in the middle of the path. “I collect descriptions,” it says. “Tell me about that lamp of yours. You may leave out the colour, it's wasted on me.”"],
    question: "What do you say?",
    choices: [{ text: "“It is small, round, warm and heavy.”", ok: true, result: "The mole holds the lamp with its eyes closed. “Oh, yes,” it says. “I can see it.” It gives you a scroll. It has never been able to read it anyway." },
      { text: "“It is bright yellow.”", ok: false, result: "“Everybody says that,” sighs the mole. It gets up, and it pushes its table over your foot." },
      { text: "“It is nice.”", ok: false, result: "The mole is quiet for a moment. Then it bites you. It takes words very seriously." }] },
  { title: "A drawing on the wall", npc: "npc_pottle", prize: { shards: 3 },
    text: ["Mrs Pottle's cousin shows you a drawing of a baby. It is not a beautiful baby. “What does he look like?” she asks. “Like his father or like me?”",
      "A lady shows you a drawing of her baby, who is not very pretty. “Well?” she says. “Who does he look like, my husband or me?”",
          "A lady holds up a drawing of an infant, who has not been lucky. “Well?” she says. “Who does he take after, would you say? My husband, or me?”"],
    question: "What do you answer?",
    choices: [{ text: "“He has your eyes.”", ok: true, result: "It is kind, it is clear, and it says nothing about the rest. She is so happy that she buys you lunch, and you keep the change." },
      { text: "“He looks like a potato.”", ok: false, result: "“Look like” is correct. It is the only thing that was correct. She has a very heavy bag." },
      { text: "“He is like his father, poor thing.”", ok: false, result: "The father was standing behind you. He is a very large man, and he has very small feelings." }] },
];
