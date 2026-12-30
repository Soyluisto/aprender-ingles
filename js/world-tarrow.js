// Zona 19: The Unfinished Country of Osmund Tarrow (sin DOM). El formato está explicado en world-data.js.
// Un texto puede ser una frase o dos versiones: [fácil (A1-B1), completa (B2-C2)]. Las opciones escritas de las charlas también: { easy, full }.

const JASPER = {
  name: "Jasper Oake, apprentice", sprite: "npc_jasper",
  persona: "A nineteen-year-old frame-maker's apprentice from outside the painting. He was tired and sat down on an empty chair in a painting, and now he's turning into paint. He speaks more and more like the label under a picture: “Young Man, Seated. Oil on canvas.” When somebody talks to him with emphasis about his real life (his cousin Agnes, the song she sings, his trade, his bad jokes) he wakes up a little. He can't stand up: the chair must never be empty. He answers what he is asked.",
};
const LUNT = {
  name: "Imogen Lunt, miller", sprite: "npc_lunt",
  persona: "The miller at the Pigment Mill, where coloured stones are ground into paint. Proud, funny, hard to please, blue to the elbows. She has one jar left of the best blue and wants twelve shards. She cares much more about being admired than about money: the price only goes down when somebody praises the colour with real emphasis ('What I need is…', 'Never have I seen…'). Flat praise insults her. She will go down to eight, and then accept a promise that the blue is for a sky and not for trousers. She answers what she is asked.",
};
const BISK = {
  name: "Basil Bisk, copyist", sprite: "npc_bisk",
  persona: "A painted man who copies pictures for a living. He once sold a copy as a real one and nobody has trusted him since. This time he is innocent: he wrote the nameless note saying the Portrait of the Founders is wrong. He is right-handed. He saw that the gold signature runs INTO the cracks of the old paint, so it was added years later, but was afraid nobody would believe him. The varnish over the signature is amber varnish, and only Cressida Fray, who looks after the pictures, has the key to that cupboard. Nervous, jokes too much.",
};
const AGNES = { name: "Agnes Oake", sprite: "npc_agnes" };
const FRAY = { name: "Cressida Fray, keeper of pictures", sprite: "npc_fray" };
const VIOLA = { name: "Viola Thorne, unfinished", sprite: "npc_viola" };

// ---------------------------------------------------------------- semijefes y boss
export const IMPASTO = { name: "Madame Impasto", sprite: "boss_impasto", trait: "leech" };
export const MARSHAL = { name: "The Varnish Marshal", sprite: "boss_marshal", trait: "armoured" };
const PENTIMENTO = {
  name: "The Pentimento", sprite: "boss_pentimento", hp: 650, atk: 39,
  phases: [{ at: 1, shell: 0.55 }, { at: 0.67, flood: 0.08, text: "She draws one finger across the ground, and where it passes there's no ground any more. The white comes towards your boots. Your shadow goes first. Then you look at your left hand, and you can see the canvas through it.", dry: "She draws one finger across the ground, and the white comes towards your boots. “It is I who am standing here,” you say, loudly and slowly. “Here I am, and here I stay.” The white stops at your toes. It goes round you, like water round a stone." }, { at: 0.34 }],
  floodText: "The white is eating away your edges", stunText: "Behind her, on the empty canvas, a left hand has drawn one quick line in charcoal. It's a very good line. The Pentimento turns round to look at it, and she forgets to strike.",
  rage: { at: 0.34, topics: [], text: "Now she has both her eyes. She has never had both before. “NOT UNTIL THEY ARE GONE SHALL I BE SEEN,” she says, and the roofs begin to fall off her dress, one by one." },
  finishers: ["Never / Rarely / Not only + inversion", "It was … that …", "What … is …"],
  mood: { sky: { dawn: { hp: 0.9 }, night: { atk: 0.9 } } },
};

const FOES = {
  hound: ["Smudge Hound", "smudge_hound", "fierce"], slime: ["Pigment Slime", "pigment_slime", "tough"], duelist: ["Gilded Duelist", "gilded_duelist", "armoured"], imp: ["Ink Imp", "ink_imp"], dragon: ["Unfinished Dragon", "unfinished_dragon", "fierce"],
  boy: ["Crying Boy", "crying_boy", "leech"], treant: ["Charcoal Treant", "charcoal_treant", "tough"], skull: ["Vanitas Skull", "vanitas_skull", "fierce"], turps: ["Turpentine Elemental", "turpentine_elemental", "leech"], soldier: ["Battle-Scene Soldier", "battle_soldier", "armoured"],
};
const { hound, slime, duelist, imp, dragon, boy, treant, skull, turps, soldier } = FOES;

export const TARROW = {
  name: "The Unfinished Country of Osmund Tarrow", dungeon: "vault", level: 40, map: "img/world-tarrow.png", theme: "wild", start: "torn_corner",
  intro: "The painter Osmund Tarrow never finished anything. When he died, he left one enormous picture, with villages and people in it, and a white space at the top. You can walk into it through a tear in the corner. The people in there know that they're made of paint. Lately, some of them have been disappearing.",
  points: {
    torn_corner: { name: "The Torn Corner", icon: "ui_home", x: 49.5, y: 93.4, text: "A corner of the canvas has come loose, and it's just big enough for a person. Behind you there's a cold room which smells of dust. In front of you it's summer, and it smells of oil." },
    varnish_town: { name: "Lower Varnish", icon: "door", x: 19.5, y: 77, daily: true, foes: [imp], text: "A village of red roofs. The paint is still wet in places, and everybody walks sideways through the doors, so as not to lose an elbow.",
      later: [["sky", "night", "A village of red roofs, with the lamps out. Everybody's asleep. You can hear forty years of tiredness snoring."], ["hand", "linnet", "A village of red roofs. Somebody has hung a flag out of the window. It says LINNET SHAW, in very large letters."]] },
    crooked_salon: { name: "The Crooked Salon", icon: "ui_read", x: 51.3, y: 53.7, daily: true, foes: [hound, boy], text: "A gallery in which no picture hangs straight. If you put one straight, all the others complain." },
    gilded_frames: { name: "The Gilded Frames", icon: "gold", x: 82.3, y: 78, daily: true, foes: [duelist], text: "Empty golden frames are standing in the grass, like gravestones. Each has a small label. When the wind blows, it only blows inside them." },
    pigment_mill: { name: "The Pigment Mill", icon: "gate_forge", x: 16, y: 54.3, daily: true, foes: [slime, imp], text: "The mill doesn't grind corn. It grinds stones, into red and yellow and green. The miller's cat is three colours, and it was white this morning." },
    still_life_table: { name: "The Still Life Table", icon: "potion", x: 19.5, y: 32.2, daily: true, foes: [skull, soldier], text: "A table as big as a town square, with a bowl of fruit on it. The apples are as big as houses. One of them has a door." },
    turpentine_ford: { name: "Turpentine Ford", icon: "well", x: 80.7, y: 53.7, daily: true, foes: [turps, slime], text: "The river looks like water, but it's what painters use to clean their brushes. People who stay too long in it come out with less colour." },
    dry_seascape: { name: "The Dry Seascape", icon: "lantern", x: 67, y: 27, daily: true, foes: [turps, dragon], text: "A stormy sea made of thick blue paint. It dried in the middle of the storm. You can climb the waves, if you mind the edges." },
    sitters_house: { name: "The Sitters' House", icon: "ui_talk", x: 84.4, y: 35.2, daily: true, foes: [boy], text: "This is where people wait who came to be painted, and weren't finished. They're sitting very still. It's a habit.",
      later: [["chair", "sitter", "This is where the unfinished people wait. Now there's one chair by the window where somebody is laughing."]] },
    charcoal_wood: { name: "Charcoal Wood", icon: "ui_mistakes", x: 48.4, y: 27, daily: true, foes: [hound, treant], text: "The trees are only black lines. There's no colour here, and over the trees there's no sky at all. It isn't day, and it isn't night.",
      later: [["sky", "night", "Black trees, under a deep blue night with one crooked moon in it. You painted that moon."], ["sky", "dawn", "Black trees, under a long pink morning. It's always just about to be day."]] },
    vanishing_point: { name: "The Vanishing Point", icon: "shrine", x: 33.9, y: 42, daily: true, foes: [soldier, dragon], text: "A low hill, where all the roads and walls and fences in the country point. From here everything looks right. When you go down again, it doesn't." },
    bare_canvas: { name: "The Bare Canvas", icon: "trap", over: "shrine", x: 49.5, y: 10.8, lair: true, text: "This is where the paint stops. In front of you there's only white. It isn't snow, and it isn't fog. It's nothing, and it hasn't been started.",
      later: [["last", "own", "There's a small house here now, in the middle of the white, with one window. Somebody very tall is sitting in the window, being seen."], ["last", "varnish", "The white shines like glass. Deep down under the varnish there's somebody very tall, looking up."]] },
  },
  // Caminos: [de, a, puntos pequeños entre medias, trazado en píxeles del mapa de 384x512].
  roads: [
    ["torn_corner", "varnish_town", 1, [[135, 425]]], ["torn_corner", "gilded_frames", 1, [[250, 428]]], ["varnish_town", "crooked_salon", 1, [[140, 345]]], ["varnish_town", "pigment_mill", 1, [[58, 336]]], ["crooked_salon", "gilded_frames", 1, [[256, 345]]],
    ["gilded_frames", "turpentine_ford", 1, [[338, 336]]], ["crooked_salon", "turpentine_ford", 1, [[256, 284]]], ["pigment_mill", "still_life_table", 1, [[60, 222]]], ["pigment_mill", "vanishing_point", 0], ["still_life_table", "vanishing_point", 0], ["vanishing_point", "crooked_salon", 0],
    ["crooked_salon", "charcoal_wood", 1, [[202, 204]]], ["turpentine_ford", "dry_seascape", 1, [[268, 210]]], ["turpentine_ford", "sitters_house", 1, [[334, 226]]], ["dry_seascape", "sitters_house", 0], ["dry_seascape", "charcoal_wood", 0], ["charcoal_wood", "vanishing_point", 0],
    ["vanishing_point", "bare_canvas", 1, [[125, 108]]],
  ],
  quests: ["m19_1", "m19_2", "m19_3", "m19_4", "m19_5"],
  elites: [
    { ...IMPASTO, at: "dry_seascape", text: "A dancer is turning on the top of the highest wave. She's a ghost, and she was painted so thickly that the paint has never dried. It runs down her arms and drips off her fingers, red, and then blue, and then red. “Never have I missed a step,” says Madame Impasto. “Not once. Not even when he stopped.” She holds out a wet hand to you. You can say that you don't dance. Or you can dance." },
    { ...MARSHAL, at: "vanishing_point", text: "An officer on horseback is standing on the hill. His armour is gold, and so shiny that you can see yourself in it, looking worried. He comes from a picture of a battle, and nobody ever painted the enemy. “At last!” cries the Varnish Marshal, and all of his little cracks light up. “Forty years have I waited for you!” You can tell him that he has the wrong battle. Or you can be the enemy that he never had." },
  ],
  lair: { at: "bare_canvas", after: "m19_4", foe: PENTIMENTO, power: 1.48, go: "Walk out onto the Bare Canvas",
    pending: "The white is still growing, and the one who makes it is",
    text: "You walk until there isn't any road, and then until there isn't any ground. Then somebody stands up. She's as tall as a church. One half of her is the best painting that you've ever seen: an arm, a shoulder, half of a sad and clever face. The other half is only red chalk. There are little roofs stuck to her dress, and one window, with a light in it. “It was I who came first,” she says. “Before the village. Before the hill. He painted me, and then he painted ALL OF THIS on top of me. Did anybody tell you?” Nobody did.",
    warning: "This fight is much harder than anything else in the country, and almost nobody wins the first time. If you fall, you wake up in Vell.",
    prep: {
      outline: { effect: "shell", at: "vanishing_point", yes: "From the hill you've seen her whole outline, with the town lying on top of it. You know which part is her, and which part is only roofs.", no: "She's covered with pieces of other people's houses, and your blows only hit those. From the Vanishing Point, perhaps, you could see where she really is.", again: "Look at the blanks from the hill again", text: "You're on the hill again. You close one eye, hold up your thumb, and look down at the white patches.", won: "A shoulder, a hip, a long hand. You draw it on the back of the letter, and you mark where the roofs are.", lost: "You get a very nice drawing of a goat." },
      fixative: { effect: "flood", at: "turpentine_ford", yes: "You've learnt how painted people hold on: they say who they are, with all their weight on it. The white can't wash you away.", no: "She'll wipe you off the picture bit by bit. At Turpentine Ford somebody has found out how to hold on.", again: "Ask again how to hold on", text: "The fisherman is still standing in the river, up to his knees, with all his colours. “Once more,” he says. “And lean on it.”", won: "“It's ME that you're looking at,” you tell the river. Not one drop of your colour comes off.", lost: "You mumble. The river takes one of your eyebrows. It gives it back, but not in the same place." },
      linnet: { when: ["hand", "linnet"], effect: "stun", yes: "The name of Linnet Shaw is on the wall again, and there's a left hand which remembers how to draw. When the Pentimento gets angry, it will distract her, and she will lose a blow.", no: "Nobody in the country has heard of Linnet Shaw. There is nobody to help you with a drawing." },
      dawn: { when: ["sky", "dawn"], yes: "You painted a dawn over the wood. The light comes in low, and her paint is warm and soft. She is weaker.", no: "It's night over the wood, and it's dark out on the canvas. She can't see you very well, and her blows are weaker." },
    },
    end: { save: "last", npc: { name: "The Pentimento", sprite: "boss_pentimento" },
      text: [`She sits down in the white, and she's still taller than you are.

“He wasn't angry with me,” she says. “That's what I can't forgive. He just had another idea. One afternoon he took a big brush, and he put a field on my feet.

“Under the paint it isn't dark. People think that it's dark. You can hear everything. I heard them being born, one after another, with their hats on. I heard them say what a lovely country it was. And never once did anybody ask what was underneath.” She looks at her chalk hand. “I didn't hate them. They were only on top of me. All I did was wipe.”

In your bag there's a pot of varnish. It would hold her where she is, for ever, and nobody would be in danger again.

There's also a brush. And there's a great deal of white here which nobody is using.`,
      `She sits down on the white ground, and even so you must look up at her.

“It wasn't because he was angry,” she says. “I think that I could have forgiven that. He simply had another idea. One afternoon he took the big brush and painted a field over my feet.

“People think that it is dark under the paint. It isn't. It is noisy. I heard all of them arrive, with their hats. I heard them say what a lovely country it was. And nobody ever thought of asking what was under it.” She looks at her other hand, which is only a red drawing. “I can't say that I hated them. But they were standing on me. All I did was wipe them away.”

You have a pot of varnish in your bag. Varnish is the clear liquid that painters put on a finished picture. It would keep her exactly where she is, for ever, and nobody would be in danger again.

You also have a brush. And there is a lot of white space up here that nobody is using.`,
          `She sits down in the white, and even so you have to look up.

“It wasn't that he was angry,” she says. “I believe I could've forgiven that. He'd simply had another idea. One afternoon he picked up the big brush and laid a field across my feet.

“It isn't dark under there. People always suppose that it is. What it is is loud. I heard every one of them arrive, with their hats on. I heard them tell each other what a lovely country it was. And at no time did it cross anybody's mind to ask what was underneath.” She considers the hand that's only chalk. “I can't say that I hated them. It's just that it was me they were standing on. All I ever did was wipe.”

You've a pot of varnish in your bag. It'd keep her exactly where she is, for good, and nobody would have anything more to fear from her.

You've also got a brush. And there's no end of white up here that nobody's using.`],
      question: "What do you do?",
      choices: [
        { id: "own", text: "Paint her a place of her own, here, on the white.", result: "You aren't Osmund Tarrow. The house comes out a bit crooked, and the window's too big. “Leave it,” she says. “It's the window that I like.” You paint until your arm hurts. As she moves into it, piece by piece, she lets go of the roofs, and down in the valley people are walking out of the white patches, asking what day it is. She complains about the colour of the door. She's finished. She's got both her hands in her lap, and everybody can see them.", gift: { shards: 13, items: ["amulet"] } },
        { id: "varnish", text: "Varnish her. Nobody will ever disappear again.", result: "It goes on like honey. She watches the brush come nearer, and she doesn't move. “Not until they're gone,” she begins, and then her mouth is shiny and still. The village is safe. They give you a dinner, and a bag of shards that you can hardly lift. The ones who were wiped away don't come back. When you leave, somebody has asked what's under the shiny place. “Nothing,” they tell the child. “It was always like that.”", gift: { shards: 24 } },
      ] },
  },
};

export const TARROW_QUESTS = {
  m19_1: {
    code: "M19-1", bestAt: 5, title: "The Chair by the Window", kind: "Rescue", minutes: 15,
    about: "A young man sat down to rest inside a painting. Now he can't get up.",
    intro: [`Hunter,

There's a painting in an old house near here which you can walk into. It's very big, and it was never finished. The man who painted it was called Osmund Tarrow.

A week ago a young man called Jasper Oake went there to mend the frame. He's an apprentice, and he's nineteen. He went inside to have a look. He was tired. He saw an empty chair, and he sat down.

He's still sitting there. His cousin Agnes has seen him from outside, and she says that his hands have begun to look like paint.

Paint takes about a week to dry.

Agnes is waiting for you at the torn corner. Please be quick. And whatever you do in there, stay on your feet.`,
      `Hunter,

In an old house not far from here there is a painting that you can walk into. It is enormous and it was never finished. A painter called Osmund Tarrow made it.

About a week ago a young man came to repair the frame, the wooden part around the picture. His name is Jasper Oake, he is nineteen, and he is learning to make frames. He went inside the painting to look around. He was very tired, there was an empty chair, and he sat down.

He is still sitting there. His cousin Agnes can see him from outside, and she says that his hands are starting to look like paint.

This kind of paint takes about a week to dry.

You will find Agnes at the torn corner, where the painting is broken. Be quick. And whatever you do in there, don't sit down.`,
          `Hunter,

In an old house not far from here there's a painting that you can walk into. It's enormous, and it was never finished. It's by a man named Osmund Tarrow.

About a week ago they had a lad in to see to the frame. That's Jasper Oake; he's an apprentice, and all of nineteen. He stepped inside to have a look round. He was worn out, and there happened to be an empty chair, so he sat down on it.

He's sitting there now. His cousin Agnes can see him from the outside, and according to her it's his hands that have started to look like paint.

It takes oils about a week to dry.

You'll find Agnes at the torn corner. Don't hang about. And whatever else you do in there, stay on your feet.`],
    steps: [
      { type: "read", at: "torn_corner", title: "What Agnes saw", npc: AGNES, go: "Speak to Agnes at the Torn Corner",
        text: [`Agnes has her cousin's toolbag on her knees, and she's holding it with both arms.

“I do know where he is,” she says. “I can see him, if I stand on the stairs. He's in a big house by the sea, in a chair by a window. It's the chair that's holding him. I'm sure of it.

“He was humming when he went in. He always hums my song, and he always gets it wrong.” She wipes her nose. “He stopped on Tuesday.

“Every picture has a frame, and every frame has a label. That's what Jasper says. If you want to know a picture, read the label first.”`,
        `Agnes is holding her cousin's bag of tools in both arms.

“I know where he is,” she says. “You can see him from the stairs. There is a big house by the sea, and he is sitting at the window in a chair. It is the chair that is holding him. I'm sure of it.

“He went in humming one of my songs, and he never gets it right.” She wipes her nose. “On Tuesday he stopped.

“Every picture has a frame, and every frame has a label with its name. Jasper always says that if you want to understand a picture, you start with what is written under it.”`,
          `Agnes has got her cousin's toolbag on her lap, and both arms round it.

“I do know where he is,” she says. “You can see him from halfway up the stairs. There's a great big house by the sea, and he's at the window, in a chair. It's the chair that's got him. I'd swear to it.

“He went in humming. It's a song of mine, and never once has he got it right.” She wipes her nose on her sleeve. “It was Tuesday that he stopped.

“There's no picture without a frame, and no frame without a label. That's Jasper for you. If you want to understand a picture, he says, you start with what it says underneath.”`],
        question: "What should you look for first?",
        choices: [
          { text: "The frame of his picture, because the label will say something about the chair.", ok: true, result: "“It'll be in the field,” says Agnes. “All of the empty frames are there. You can see them shining.” She gives you a small glass bottle out of the toolbag. “It's for turpentine,” she says. “He uses it to get paint off. I don't know if it works on… on people.” She doesn't finish the sentence. You put the bottle in your pocket, and you step into the summer." },
          { text: "Another chair for him.", ok: false, result: "One chair is quite enough trouble! “Read the LABEL first,” says Agnes. “That's what he'd say. The frames are all in the field: you can see them shining.” She gives you a small glass bottle out of the toolbag. “For turpentine,” she says. “He uses it to get paint off.” You put it in your pocket, and you step into the summer." },
          { text: "The words of the song.", ok: false, result: "Keep the song. It'll be useful, later. But first the LABEL: “If you want to know a picture, read the label first.” “The frames are all in the field,” says Agnes. She gives you a small glass bottle out of the toolbag. “For turpentine,” she says. “He uses it to get paint off.” You put it in your pocket, and you step into the summer." },
        ] },
      { type: "read", at: "gilded_frames", title: "The label", prop: "grave_sign", go: "Look for the right label at the Gilded Frames",
        text: [`You walk along the rows and read. “STORM, WITH TOO MUCH BLUE.” “PORTRAIT OF A LADY WHO LEFT.” And then, on a small frame near the end:

“THE CHAIR BY THE WINDOW.
SELDOM DOES THIS CHAIR STAY EMPTY.
NEVER DOES IT LET GO FOR NOTHING.”

Under that somebody has added in charcoal: “It's not the PERSON that it wants. It's a person. Any person. O.T.”`,
        `You walk along the rows of empty frames and read the labels. “Storm, with Too Much Blue.” “Portrait of a Lady Who Had to Leave.” Then, on a small frame near the end, you find it.

“The Chair by the Window. Seldom does this chair stay empty. Never does it let go for nothing.”

Under it somebody has added a line in charcoal. “The chair doesn't care who is sitting on it,” it says. “It only asks that somebody is. O.T.”`,
          `You go along the rows, reading. “Storm, with Too Much Blue.” “Portrait of a Lady Who Had to Leave.” Then, on quite a small frame, almost at the end, there it is.

“The Chair by the Window. Seldom does this chair stay empty. Never does it let go for nothing.”

There's a line underneath that's been added in charcoal. “It isn't the sitter it minds about,” it says. “All it asks is that there should be one. O.T.”`],
        question: "What does the label tell you?",
        choices: [
          { text: "The chair will let Jasper go if it gets something in return: for example, another person.", ok: true, result: "“NEVER does it let go FOR NOTHING.” So it does let go, for something! The picture needs a sitter. It doesn't care who. That gives you two ways. You could wash him off with turpentine, and leave the chair empty and angry. Or you could find somebody who'd LIKE to sit there. You can't imagine who. Then you think of the name of the house: the SITTERS' House." },
          { text: "The chair never lets anybody go.", ok: false, result: "Read to the end: “Never does it let go FOR NOTHING.” So it does let go, for something! The picture needs a sitter, and it doesn't care who. You could wash him off with turpentine. Or you could find somebody who'd LIKE to sit there. You can't imagine who. Then you think of the name of the house: the SITTERS' House." },
          { text: "The chair is usually empty.", ok: false, result: "“SELDOM does it stay empty”: hardly ever! And “never does it let go FOR NOTHING”: so it does let go, for something. The picture needs a sitter, and it doesn't care who. You could wash him off with turpentine. Or you could find somebody who'd LIKE to sit there. You think of the name of the house: the SITTERS' House." },
        ] },
      { type: "fight", at: "turpentine_ford", foes: [turps], go: "Fill the bottle at Turpentine Ford", text: "You kneel down at the edge and hold the bottle under. The river smells so strong that your eyes water. One drop falls on your sleeve, and the sleeve goes white. Then the river stands up. It has arms, and it's as clear as glass, and in the middle of it there are colours turning slowly: a red scarf, a yellow hat, somebody's brown eyes. It has cleaned a lot of people. It would like to do you next.", won: "It falls back into its bed with a splash, and for a second the water is full of colours. You've got a full bottle. You hold it well away from your face. The house by the sea is just up the path. In one of the windows somebody is sitting very, very still." },
      { type: "talk", at: "sitters_house", npc: JASPER, go: "Speak to Jasper in the Sitters' House",
        scene: "In a room by the sea, inside a painting. Jasper Oake, an apprentice, is stuck in a chair and is turning into paint; he talks like the label under a picture. The player must wake him by speaking with emphasis about his real life: Agnes, the song, his trade.",
        open: ["He doesn't turn his head. He can't. “Young Man, Seated,” he says. “Oil on canvas. The light comes from the left.”",
          "He doesn't turn his head, because he can't. “Young Man, Seated,” he says politely, like the label of a picture. “Oil on canvas, painter unknown. Look at the light, which comes from the left.”",
          "He doesn't turn his head; he can't. “Young Man, Seated,” he says pleasantly. “Oil on canvas, artist unknown. Note the light, which comes from the left.”"],
        goals: [
          { id: "agnes", text: "Tell him that Agnes sent you", rule: "The player has told Jasper that Agnes sent them, is waiting or misses him." },
          { id: "song", text: "Remind him of the song", rule: "The player has mentioned the song or the humming." },
          { id: "stand", text: "Ask if he wants to get up", rule: "The player has asked if he wants to leave or get up, or said they will get him out." },
        ],
        script: [
          { say: ["You say his name. Nothing happens. You'll have to say it as if you meant it.", "You say his name, and nothing happens. Normal sentences don't reach him. You need a sentence with strong emphasis.",
          "You say his name, and nothing happens. Ordinary sentences just slide off him. It'll have to be something with some weight behind it."], options: {
            easy: [
              { text: "“It was Agnes who sent me!”", ok: true, why: "“It was Agnes who…”: all the weight falls on her name. His eyes move." },
              { text: "“It was Agnes which sent me!”", ok: false, why: "For a person: “It was Agnes WHO sent me”." },
              { text: "“Was Agnes who sent me!”", ok: false, why: "English always needs a subject: “IT was Agnes who…”" }],
            mid: [
              { text: "“It was Agnes who sent me!”", ok: true, why: "“It was … who” puts the emphasis on the person." },
              { text: "“It was Agnes which sent me!”", ok: false, why: "For a person we use “who”." },
              { text: "“It was Agnes who did sent me!”", ok: false, why: "After “did” we use the basic verb." }],
            full: [
              { text: "“Not once has Agnes left those stairs since Tuesday.”", ok: true, why: "“Not once HAS Agnes left…”: a negative first, and the verb turns round. His eyes move." },
              { text: "“Not once Agnes has left those stairs since Tuesday.”", ok: false, why: "With “not once” at the front, turn it round: “not once HAS AGNES left…”" },
              { text: "“Not once has left Agnes those stairs since Tuesday.”", ok: false, why: "Only the auxiliary jumps: “has AGNES LEFT”." }] } },
          { say: ["“Agnes,” he says slowly. “Girl on a Staircase. No. No, wait. She's my… She sings. What does she sing?”", "“Agnes,” he says slowly. “Girl on a Staircase. No. Wait, she is my… She used to sing something. What was it that she used to sing?”",
          "“Agnes,” he says slowly. “Girl on a Staircase, unsigned. No. Hang on, she's my… There was something that she used to sing. What was it that she used to sing?”"], options: {
            easy: [
              { text: "“You do know that song. You always hum it!”", ok: true, why: "“You DO know it”: “do” in a normal sentence, just to push. He begins to hum, and he gets it wrong." },
              { text: "“You do knows that song. You always hum it!”", ok: false, why: "After “do”, the simple verb: “you do KNOW”." },
              { text: "“You are know that song. You always hum it!”", ok: false, why: "To add force: “You DO know that song”." }],
            mid: [
              { text: "“You do know that song. You always hum it!”", ok: true, why: "“Do” + verb gives emphasis in a positive sentence." },
              { text: "“You do knows that song. You always hum it!”", ok: false, why: "After “do” we use the basic verb." },
              { text: "“You are know that song. You always hum it!”", ok: false, why: "For emphasis we use “do”, not “are”." }],
            full: [
              { text: "“Rarely have I heard a tune hummed so badly. That's the one.”", ok: true, why: "“Rarely HAVE I heard…” He begins to hum, and he gets it wrong in all the right places." },
              { text: "“Rarely I have heard a tune hummed so badly. That's the one.”", ok: false, why: "“Rarely” at the front turns the verb round: “rarely HAVE I heard”." },
              { text: "“Rarely did I heard a tune hummed so badly. That's the one.”", ok: false, why: "After “did”, the base form. Or better: “rarely have I heard”." }] } },
          { say: ["He's crying a little. It's blue. “I only sat down for a minute,” says Jasper Oake, in his own voice.", "He is crying a little, and his tears are blue. “I only sat down for a minute,” says Jasper Oake, and for the first time he says “I”.",
          "He's crying, slightly, in blue. “I only sat down for a minute,” says Jasper Oake, and for the first time it's him saying it."], options: {
            easy: [
              { text: "“What you need is somebody to help you up.”", ok: true, why: "“What you need IS…”: the important thing comes last. He nearly smiles." },
              { text: "“What you need it's somebody to help you up.”", ok: false, why: "“What you need IS somebody…”, with no “it”." },
              { text: "“That you need is somebody to help you up.”", ok: false, why: "“The thing that” = WHAT. “WHAT you need is…”" }],
            mid: [
              { text: "“What you need is somebody to help you up.”", ok: true, why: "“What you need is…” puts the emphasis on the thing." },
              { text: "“What you need it is somebody to help you up.”", ok: false, why: "We don't add “it” here." },
              { text: "“That you need is somebody to help you up.”", ok: false, why: "The structure starts with “What”." }],
            full: [
              { text: "“Under no circumstances am I leaving you here.”", ok: true, why: "“Under no circumstances AM I…” He nearly smiles, and a flake of paint falls off." },
              { text: "“Under no circumstances I'm leaving you here.”", ok: false, why: "Turn it round: “under no circumstances AM I leaving”." },
              { text: "“Under any circumstances am I leaving you here.”", ok: false, why: "You need the negative at the front: “under NO circumstances”." }] } },
        ],
        end: ["“It isn't me that it wants,” says Jasper. “I've been listening to it. It just can't bear to be empty.” He tries to lift one hand. It comes up a little way, with long threads of paint, and it falls back. “You'll have to be quick,” he says. “I keep forgetting what I do. Is it something with wood?” From the next chair somebody gives a small cough.",
          "“The chair doesn't want me,” says Jasper. “I have had a lot of time to listen to it. It just hates being empty.” He tries to lift his hand. It moves a little, with long lines of paint hanging from it, and falls back. “I would be quick if I were you,” he says. “I keep forgetting what my job is. Is it something with wood?” In the next chair somebody coughs.",
          "“It isn't me that it's after,” says Jasper. “I've had plenty of time to listen to it. It's being empty that it can't stand.” He tries to raise a hand. Up it comes, an inch or two, trailing long threads of paint, and down it goes again. “I'd be quick about it, if I were you,” he says. “It keeps slipping my mind what I do for a living. Was it something to do with wood?” In the next chair along, somebody gives a small cough."],
        fail: "“Note the light,” says Jasper, “which comes from the left.” Your words ran off him like rain. Try again, and lean on them." },
      { type: "choose", at: "sitters_house", save: "chair", go: "Get Jasper out of the chair", npc: VIOLA,
        text: [`It was the lady in the next chair who coughed. She has a lovely collar, one ear, and no hands. Her face is only a few lines.

“Viola Thorne,” she says. “I'm not finished. He did the collar first, and then he had lunch.” She looks at Jasper's chair. She looks at the window. “I've sat here for forty years with my back to the sea. What I'd like, more than anything, is that chair.”

“You couldn't ever get up,” you tell her. It's only fair.

“I know,” says Viola. “But I'd be SOMEBODY sitting there.”

And there's the bottle in your pocket. It would wash Jasper out in a minute, and nobody would have to sit anywhere. But turpentine doesn't choose. Some of him would go with the paint. You look at him. He's humming.`,
        `The cough came from the woman in the next chair. She has a beautiful collar, only one ear, no hands and almost no face.

“Viola Thorne,” she says. “Please excuse me. I'm not finished. He painted my collar first, and then he went to have lunch.” She looks at Jasper's chair, and then at the window behind it. “For forty years I have sat with my back to the sea. The one thing that I would like is that chair.”

“You would never be able to stand up again,” you tell her, because somebody should.

“I know,” says Viola. “But I would be the one who is sitting in it.”

You also have the bottle in your pocket. It is turpentine, the liquid that removes paint. It would free him in a minute, and nobody would have to sit there. But turpentine removes everything, and some of him would disappear with the paint. You look at him. He is humming.`,
          `The cough came from the lady in the next chair along. She's got an exquisite collar, a single ear, no hands, and not much in the way of a face.

“Viola Thorne,” she says. “You must excuse me; I'm not finished. It was the collar that he did first, and after that he went to lunch.” She looks across at Jasper's chair, and past it, at the window. “Forty years I've sat with my back to the sea. If there's one thing that I should like, it's that chair.”

“There'd be no getting up again,” you tell her, since somebody ought to.

“I do realise that,” says Viola. “But it'd be me who was sitting in it.”

There's always the bottle in your pocket. That'd have him out in a minute, and nobody need sit anywhere. Only turpentine isn't particular. Some of him would come away with the paint. You look at him. He's humming.`],
        question: "How do you get him out?",
        choices: [
          { id: "sitter", text: "Help Viola to change places with him.", result: "She stands up, and it takes a long time, as nobody ever drew her knees. Jasper falls on the floor. Viola sits down. And as she turns to the window, it comes: a cheek, a mouth, two brown hands, one after the other, as if somebody had come back from lunch. She looks at the sea. “Oh,” says Viola Thorne. “It MOVES.” It doesn't. You don't tell her. Out on the stairs Agnes hits her cousin with his own toolbag, and then she doesn't let go of him.", gift: { items: ["amulet"] } },
          { id: "solvent", text: "Use the turpentine. It's quick, and nobody else has to sit there.", result: "He comes off the chair like a label off a jar. By evening he's as pink as a ham, and eating. Agnes sings to him while she washes the pots. “That's pretty,” says Jasper. “What is it?” Her hands stop in the water. “It's nothing,” says Agnes. “It's just a song.” She pays you what you'd agreed, and a little bit more, and she doesn't look at you.", gift: { shards: 12 } },
        ] },
    ],
    epilogueOn: "chair",
    epilogue: { sitter: "Jasper Oake is making frames again. Viola Thorne is sitting by the window, and she's the only person in that house who has been finished. She waves with both hands.", solvent: "Jasper Oake is making frames again. He hums while he works. It's a different tune, and he always gets it right." },
    reward: { xp: 255, shards: 10, items: ["potion", "scroll"], piece: "tarrow_bracers", best: ["aegis"] },
  },

  m19_2: {
    code: "M19-2", bestAt: 6, title: "A Sky Left Blank", kind: "Finish the work", minutes: 15,
    about: "There's a wood without a sky. Nobody in the country has slept for forty years.",
    intro: [`Hunter,

I've had a letter from inside a painting. The writing is lovely, but it smears.

It's from a village called Lower Varnish. The painter who made it, Osmund Tarrow, never painted the sky over the wood. He left it blank. So there isn't any day there, and there isn't any night. The people can't tell when to go to bed. They haven't slept for forty years, and they've become very bad-tempered.

They want somebody to paint the sky. They can't do it themselves. They say that it would be like cutting your own hair.

You'll need blue, and a brush, and somebody should find out why he left it.

I know that you aren't a painter. I told them so. They wrote back: “Neither was he, some days.”`,
      `Hunter,

I have received a letter from inside the painting. The writing is lovely, but the ink is still wet.

It comes from a village called Lower Varnish. It seems that the painter never painted the sky over the wood there. So in the village it is never day and never night, and they don't know when to go to bed. They haven't slept for forty years, and they are very bad-tempered.

They want somebody to come and paint the sky. They don't think that they can do it themselves. They say that it would be like cutting your own hair.

You will need blue paint and a brush, and I think that you should find out why the painter stopped.

I told them that you aren't a painter. “Some days he wasn't a painter either,” they answered.`,
          `Hunter,

I've had a letter from the inside of a painting. It's in a lovely hand, but it does smear.

It comes from a village by the name of Lower Varnish. It seems that the man who painted them, one Osmund Tarrow, never got round to the sky over the wood. He left it blank, and consequently they've got neither day nor night there, nor any means of knowing when it's bedtime. Not a wink have they slept in forty years, and I gather that tempers are short.

What they want is for somebody to come and paint it in. It's not a thing that they feel they can do themselves. They compare it to cutting one's own hair.

You'll be needing blue, and a brush, and I'd say it was worth finding out what stopped him.

I did point out that you're no painter. “Neither was he, some days,” they wrote back.`],
    steps: [
      { type: "read", at: "varnish_town", title: "What the neighbours want", prop: "ui_talk", go: "Hear what they want in Lower Varnish",
        text: [`The whole village has come out to tell you. They're all talking at the same time, and they've all got grey circles under their eyes.

“What we need is NIGHT,” says the baker. “I want to lie down in the dark.”
“What we need is MORNING,” says the postman. “I want to wake up.”
“You can't wake up if you haven't been to sleep,” says the baker.
“You can't go to sleep if you never GOT up,” says the postman. They've had this conversation before. It's been going on since the picture was painted.

“We've only got enough white wall for one sky,” says an old woman. “Whichever you paint, it'll stay like that.”`,
        `The whole village has come to tell you about the problem. They all talk at once, and every one of them looks very tired.

“We want night,” says the baker. “I want to lie down in the dark.”
“We want morning,” says the postman. “I miss getting up.”
“How can you miss it? You have never been to bed.”
“How can I go to bed if I have never got up?” They have clearly had this argument many times.

“There is only space for one,” an old woman tells you. “The one that you paint will stay there for ever.”`,
          `The entire village has turned out to tell you about it. They're doing it all at once, and there isn't one of them who hasn't got rings under their eyes.

“What we want is some night,” says the baker. “I'd like to lie down in the dark.”
“What we want is a morning,” says the postman. “It's getting up that I miss.”
“How can you miss it? You've never been to bed.”
“How can I go to bed, when I've never been up?” It's plainly not the first time that they've had this out. They've been having it out since the paint was wet.

“There's only the room for one,” an old woman tells you. “Whichever it is that you put up there, it's there for good.”`],
        question: "What's the problem?",
        choices: [
          { text: "There's only room for one sky, and they don't agree on which.", ok: true, result: "“Don't let them hurry you,” says the old woman. “Whatever you paint, half of them will complain. They'd complain if you painted both.” She yawns so widely that you can see the canvas. “The blue is at the mill,” she says. “She'll ask too much for it. Don't tell her that it's nice. Nice! The last person who said ‘nice’ came home green.”" },
          { text: "Nobody wants a sky.", ok: false, result: "They ALL want one. The baker wants a night, and the postman wants a morning, and there's only room for one. “Whatever you paint, half of them will complain,” says the old woman. “The blue is at the mill. She'll ask too much for it. Don't tell her that it's nice. The last person who said ‘nice’ came home green.”" },
          { text: "They haven't got a baker.", ok: false, result: "They've got a baker. He's the one who's shouting. He wants a night, and the postman wants a morning, and there's only room for ONE. “The blue is at the mill,” says the old woman. “She'll ask too much for it. Don't tell her that it's nice. The last person who said ‘nice’ came home green.”" },
        ] },
      { type: "talk", at: "pigment_mill", npc: LUNT, go: "Bargain for the blue at the Pigment Mill",
        scene: "At a mill which grinds coloured stones. Imogen Lunt, the miller, has the last jar of the best blue and asks twelve shards for it. The player haggles: the price only comes down if they praise the colour with real emphasis and promise to use it for a sky.",
        open: ["“Twelve shards,” says the miller, before you've opened your mouth. She's blue to the elbows. She has put a jar on the table. It's as if somebody had opened a window.",
          "“Twelve shards,” says the miller, before you can say anything. Her arms are blue up to the elbows. There is a jar on the table between you, and its blue is so bright that it looks like an open window.",
          "“Twelve shards,” says the miller, before you can get a word out. She's blue to the elbows. The jar's on the table between you, and it's like having a window open."],
        goals: [
          { id: "praise", text: "Praise the blue with real feeling", rule: "The player has praised the colour emphatically, not just 'nice'." },
          { id: "use", text: "Tell her what it's for", rule: "The player has said that the blue is for the sky." },
          { id: "price", text: "Get a better price", rule: "The player has asked for a lower price or made an offer." },
        ],
        script: [
          { say: ["“Well?” says Imogen Lunt. “Say something about it. Be careful.”", "“Come on,” says Imogen Lunt. “Tell me what you think of it. And be careful what you say.”",
          "“Well, go on,” says Imogen Lunt. “Tell me what you think of it. I'd be careful, if I were you.”"], options: {
            easy: [
              { text: "“I've never seen such a beautiful blue!”", ok: true, why: "“Such a beautiful blue!”: SUCH + a + adjective + noun. “Eleven,” she says at once." },
              { text: "“I've never seen so beautiful blue!”", ok: false, why: "With a noun: “SUCH A beautiful blue”. (“So” goes with the adjective alone.)" },
              { text: "“I've never seen a such beautiful blue!”", ok: false, why: "The order is “SUCH A beautiful blue”." }],
            mid: [
              { text: "“I've never seen such a beautiful blue!”", ok: true, why: "“Such a” + adjective + noun gives emphasis." },
              { text: "“I've never seen so a beautiful blue!”", ok: false, why: "We say “such a beautiful blue”." },
              { text: "“I never saw such beautiful a blue!”", ok: false, why: "The order is “such a beautiful blue”." }],
            full: [
              { text: "“Never in my life have I seen a blue like it.”", ok: true, why: "“Never in my life HAVE I seen…” “Eleven,” she says at once." },
              { text: "“Never in my life I have seen a blue like it.”", ok: false, why: "“Never” first, so the verb turns round: “HAVE I seen”." },
              { text: "“Never in my life have I saw a blue like it.”", ok: false, why: "“Have I SEEN.”" }] } },
          { say: ["“It's three days' work, that jar,” she says. “It isn't for a pair of trousers, is it? They ALWAYS want it for trousers.”", "“It took me three days to make what is in that jar,” she says. “I hope that it isn't for somebody's trousers. It is almost always for trousers.”",
          "“There's three days of my life in that jar,” she says. “I hope that it's not for anybody's trousers. It's nearly always for trousers.”"], options: {
            easy: [
              { text: "“No. What I want to paint is the sky.”", ok: true, why: "“What I want to paint IS the sky.” You kept the best word for the end. She puts down her cloth." },
              { text: "“No. What I want to paint are the sky.”", ok: false, why: "One sky: “what I want to paint IS the sky”." },
              { text: "“No. What do I want to paint is the sky.”", ok: false, why: "It isn't a question: “what I WANT to paint is…”" }],
            mid: [
              { text: "“No. What I want to paint is the sky.”", ok: true, why: "“What I want to paint is…” gives emphasis to “the sky”." },
              { text: "“No. That I want to paint is the sky.”", ok: false, why: "The structure starts with “What”." },
              { text: "“No. What do I want to paint is the sky.”", ok: false, why: "It isn't a question, so we don't use “do”." }],
            full: [
              { text: "“Trousers! It's the sky that it's for.”", ok: true, why: "“It's the sky that it's for.” You kept the weight on one word. She puts down her cloth." },
              { text: "“Trousers! It's for the sky what it is.”", ok: false, why: "“It's the sky THAT it's for.”" },
              { text: "“Trousers! Is the sky that it's for.”", ok: false, why: "“IT'S the sky that…”: you can't lose “it”." }] } },
          { say: ["“The sky,” says Imogen Lunt. She's quiet for a moment. “The one over the wood. Ten, then. I've got a mill to run.”", "“The sky,” says Imogen Lunt, and for a moment she says nothing else. “The sky over the wood. All right, ten shards. I have a mill to pay for.”",
          "“The sky,” says Imogen Lunt, and for a moment that's all she says. “The one up over the wood. Call it ten. I've got a mill to keep going.”"], options: {
            easy: [
              { text: "“I do want it, but I can only pay eight.”", ok: true, why: "“I DO want it, but…”: strong first, and then the price. That's how it's done." },
              { text: "“I do want it, but I can pay only until eight.”", ok: false, why: "“I can only pay eight.” (“Until” is for time.)" },
              { text: "“I do wants it, but I can only pay eight.”", ok: false, why: "“I do WANT it.”" }],
            mid: [
              { text: "“I do want it, but I can only pay eight.”", ok: true, why: "“I do want” is stronger than “I want”." },
              { text: "“I do want it, but I can only to pay eight.”", ok: false, why: "After “can” we use the verb without “to”." },
              { text: "“I am want it, but I can only pay eight.”", ok: false, why: "For emphasis we use “do”." }],
            full: [
              { text: "“Were I a rich painter, you'd have your ten. Eight?”", ok: true, why: "“Were I…” = “if I were…”, in its best clothes. She laughs out loud." },
              { text: "“Were I be a rich painter, you'd have your ten. Eight?”", ok: false, why: "“WERE I a rich painter”: nothing more." },
              { text: "“Was I a rich painter, you'd have your ten. Eight?”", ok: false, why: "In inversions it's always “WERE I”." }] } },
        ],
        end: ["She spits blue into her hand, and holds it out. You shake it. You'll be blue until Thursday. Then she doesn't take the money. “Bring me the jar back,” says Imogen Lunt. “It's the jar that's expensive. And listen. He came here for that blue, you know. Tarrow. Three times. And three times he stood there, where you are, and went away again without it.” She turns back to her stones. “Your brush is stuck in the fruit,” she says. “Don't ask me. Ask him.”",
          "She spits blue paint into her hand and holds it out, and you shake it. Your hand will be blue for days. But then she refuses your money. “Just bring the jar back,” says Imogen Lunt. “The jar is the expensive thing. And I will tell you something. I made that blue for the painter. Three times he stood where you are standing, and three times he went home without it.” She goes back to work. “His brush is in the fruit,” she says. “Don't look at me. I didn't put it there.”",
          "She spits blue into her palm, and holds it out. You shake on it; you'll be blue till Thursday. But when it comes to it she won't have your money. “Just see that I get the jar back,” says Imogen Lunt. “It's the jar that costs. And I'll tell you something for nothing. It was him that I ground it for, that blue. Three times he came, Tarrow, and three times he stood where you're standing, and three times he went off home without it.” She goes back to her stones. “It's in the fruit, his brush,” she says. “Don't look at me. I didn't put it there.”"],
        fail: "“‘Nice’,” repeats the miller. The price goes up to thirteen. She takes the lid off the green. You'd better say it again, and mean it." },
      { type: "fight", at: "still_life_table", foes: [skull], go: "Get the brush on the Still Life Table", text: "You climb up by the tablecloth. The brush is standing in the biggest apple, as if somebody had thrown it, hard, from a long way off. In front of the apple there's a candle, and an hourglass, and a skull. Painters used to put them in to remind people that they were going to die. This skull takes its job seriously. It lifts itself off the table, and the candle goes out. “NO LATER THAN TODAY,” it says.", won: "It rolls away between the grapes, still counting. You pull at the brush with both hands, and out it comes, and you sit down in a dish of cherries. There's a piece of paper wound round the handle. “DAMN THE SKY,” it says. It's been underlined three times. The pen went through the paper." },
      { type: "read", at: "vanishing_point", title: "The painter's notes", prop: "ui_read", go: "Look for Tarrow's notes at the Vanishing Point",
        text: [`From here you can see all of it: the roofs, the river, the black trees with nothing above them. This is where his chair stood. His notes are under a stone.

“MONDAY. The sky must wait. It's too windy.
TUESDAY. The sky must wait. The blue is too expensive.
FRIDAY. The sky must wait. I've got a visitor.” There wasn't a visitor. He'd crossed it out.

They go on like that for years. The last page is short.

“The rest of it is good. It really is good. If I do the sky badly, I'll spoil it all. Had I been braver, there would be a sky.”`,
        `From this hill you can see everything: the roofs, the river and the black trees with nothing above them. The painter used to sit here. You find some of his notes under a stone.

“Monday. The sky must wait. Too windy. Tuesday. The sky must wait. Have you seen the price of blue? Friday. The sky must wait, because I am expecting a visitor.” There was no visitor: he has crossed that word out.

The notes continue like this for years. The last page is short.

“The rest of the picture is good. It really is good. Now I can only destroy it. If I had been braver, there would be a sky.”`,
          `You can see the lot from up here: the roofs, and the river, and the black trees without a thing above them. This is where he used to sit. There are some notes of his, under a stone.

“Monday. Sky will have to wait. Too windy. Tuesday. Sky will have to wait. Have you seen what she wants for blue? Friday. Sky will have to wait, as I'm expecting a visitor.” There was no visitor; he'd struck it out himself.

They go on in the same vein for years. The final page is a short one.

“The rest of it's good. It actually is good. All I could do now is ruin it. Had I been braver, there would be a sky.”`],
        question: "Why didn't he paint the sky?",
        choices: [
          { text: "He was afraid of spoiling the picture.", ok: true, result: "“Had I been braver” = “if I had been braver”. It wasn't the wind, and it wasn't the money. The rest was good, so he was afraid. You sit there for a moment, with a brush that's too big for you, and with blue hands. You're afraid too. It helps to know that. In the corner of the last page there's a tiny drawing of a moon. It's crooked. It's lovely." },
          { text: "It was too windy.", ok: false, result: "On Monday! And on Tuesday it was the price, and on Friday a visitor who didn't exist. Read the last line: “HAD I BEEN BRAVER” = “if I had been braver”. The rest was good, and he was afraid to spoil it. You sit there for a moment, with a brush that's too big for you. You're afraid too. It helps to know that." },
          { text: "He didn't have time.", ok: false, result: "He had years! Those are excuses. Read the last line: “HAD I BEEN BRAVER” = “if I had been braver”. The rest was good, and he was afraid to spoil it. You sit there for a moment, with a brush that's too big for you. You're afraid too. It helps to know that." },
        ] },
      { type: "choose", at: "charcoal_wood", save: "sky", go: "Paint the sky over Charcoal Wood", title: "The blank sky", prop: "mural",
        text: [`You're standing in a wood made of black lines, with a ladder, a brush, and a jar of the best blue in the world. Over you there's nothing.

The whole village has come. They've brought chairs. Nobody's saying a word. The baker has brought his pillow. The postman has brought his bag.

If you make it NIGHT, they'll sleep at last. But in this wood there are things that hunt in the dark, and they'll get stronger.

If you make it DAWN, the things that hunt will run from the light. But nobody can sleep in a dawn. They'll be awake for ever, on the best morning that they've ever had.

Your hand is shaking a bit. You dip the brush in the blue.`,
        `You are in a wood of black lines, with a ladder, a brush and a jar of the best blue. Above you there is nothing at all.

The whole village has come with chairs. Nobody is speaking, which is very unusual for them. The baker has brought his pillow and the postman has brought his bag.

If you paint night, they will sleep at last. But there are animals in this wood that hunt in the dark, and they will be happy too.

If you paint dawn, the time when the sun comes up, those animals will run away. But nobody can fall asleep at dawn. The people will stay awake for ever, on the most beautiful morning that they have ever seen.

Your hand shakes a little. You put the brush into the blue.`,
          `Here you are, in a wood that's nothing but black lines, with a ladder, a brush, and a jar of the best blue there is. There's nothing whatever above you.

They've all come. They've brought chairs. Nobody's saying a word, which for them must be something of a record. The baker's got his pillow with him, and the postman's got his bag.

Make it night, and they'll sleep, finally. Only there are things in this wood that hunt after dark, and they'd be all the better for it.

Make it dawn, and it's those same things that'll run. But nobody ever fell asleep in a dawn. They'd be up for good, on the finest morning they'd ever known.

Your hand isn't quite steady. You dip the brush into the blue.`],
        question: "What do you paint?",
        choices: [
          { id: "night", text: "Night, with a crooked moon.", result: "It's the moon that does it. It comes out crooked. Somebody laughs, and then somebody yawns, and it goes along the chairs like the wind through corn. The baker is asleep before you've done the stars. They sleep where they're sitting, all of them, in their hats. Somewhere far off in the trees a dog begins to howl. You get down quietly. On the last chair somebody has left you a blanket.", gift: { shards: 7 } },
          { id: "dawn", text: "Dawn, with the light just coming.", result: "First a thin line of yellow. Then pink. Then you find out that if you hardly touch it, the blue goes on for ever. Something with teeth runs away between the trees, with its paws over its eyes. “GOOD MORNING!” shouts the postman. He's crying. He knocks at every door in the village, and there's a letter for everybody; he'd written them himself. The baker takes his pillow home. He says it's a very good sky. He says it with his eyes shut.", gift: { items: ["potion", "aegis"] } },
        ] },
    ],
    epilogueOn: "sky",
    epilogue: { night: "It's night over Charcoal Wood, with a crooked moon. In Lower Varnish they're asleep. Something in the wood is not.", dawn: "It's dawn over Charcoal Wood, and it always will be. In Lower Varnish they've had eleven breakfasts." },
    reward: { xp: 275, shards: 11, items: ["potion", "aegis"], piece: "tarrow_mantle", best: ["scroll"] },
  },

  m19_3: {
    code: "M19-3", bestAt: 6, title: "The Hand Behind the Portrait", kind: "Mystery", minutes: 15,
    about: "An unsigned note says that the most famous portrait in the country is wrong.",
    intro: [`Hunter,

In Lower Varnish they have one great treasure. It's called the Portrait of the Founders. It shows the first people of the village, and it's signed “O. TARROW” in gold. It's the best thing in the whole picture. People come and look at it when they're unhappy.

Last week somebody pushed a note under the door. It wasn't signed. It said: “THE PORTRAIT IS NOT WHAT IT SAYS.”

Now half of the village believes that it's a fake, and the other half has stopped talking to them.

They'd like a stranger to look into it. You'll be asked about paint, and frames, and gold. I don't know anything about paint. But I do know something about notes without a name on them. The person who writes one is usually afraid, and usually right.`,
      `Hunter,

The village of Lower Varnish has one great treasure: the Portrait of the Founders. It shows the first people of the village, and it is signed in gold letters: “O. Tarrow”. It is the best thing in the whole painting, and people go to look at it when they are sad.

Last week somebody pushed a note under a door. There was no name on it. “The Portrait is not what it says,” the note said.

Now half of the village thinks that it is a forgery, a false copy, and the other half is not speaking to them.

They want a stranger to find out the truth. They will talk about paint, frames and gold, and I know nothing about those things. But I know something about notes without a name. Usually the writer is frightened. And usually the writer is right.`,
          `Hunter,

Lower Varnish has got one real treasure, and that's the Portrait of the Founders. It shows the first people of the village, and it's signed, in gold, “O. Tarrow”. It's far and away the best thing in the whole picture. They go and stand in front of it when they're low.

Last week a note was pushed under the door. There was no name on it. “The Portrait is not what it says,” it said.

By now half the village is convinced that it's a forgery, and it's the other half who aren't speaking to them.

What they'd like is for a stranger to look into it. There'll be talk of paint, and frames, and gold leaf, none of which I know the first thing about. I do know a bit about unsigned notes. It's generally somebody who's frightened that writes them. It's generally somebody who's right, too.`],
    steps: [
      { type: "read", at: "crooked_salon", title: "The Portrait of the Founders", npc: FRAY, go: "Look at the portrait in the Crooked Salon",
        text: [`Nine people are looking out of the picture at you. They look as if they'd just been told something funny, and were trying not to laugh. It's so good that for a moment you forget why you came.

“It is by OSMUND TARROW,” says Cressida Fray, who looks after the pictures, before you've asked. “It is signed. There can be no doubt whatever.” She has a bunch of keys at her belt, and she's holding on to it.

You look closely at the signature. The paint of the picture is old, and it's full of fine cracks. The gold letters are on top. In some places the gold has run down INTO the cracks.`,
        `Nine faces are looking out of the picture, as if they were trying not to laugh. It is so good that for a moment you forget why you came.

“Osmund Tarrow painted it,” says Cressida Fray, who looks after the pictures, although you haven't asked. “It is signed. There is no doubt at all.” She has a ring of keys on her belt, and she is holding them tightly.

You look closely at the signature. The picture is old, and the paint has many very thin cracks, small lines where it has broken. The gold letters are on top of them, and in some places the gold has run down into the cracks.`,
          `There are nine of them, looking out at you as though somebody had just said something funny and they were doing their best not to laugh. It's so good that for a moment it goes clean out of your head what you came for.

“It is by Osmund Tarrow,” says Cressida Fray, who looks after the pictures, though you hadn't asked. “It's signed. There can be no question about it whatever.” She's got a bunch of keys at her belt. She's got hold of it, too.

You bend down to look at the signature. The picture's old, and the paint's covered in hairline cracks. The gold lettering lies over them. Here and there it's run down inside.`],
        question: "What does the gold in the cracks tell you?",
        choices: [
          { text: "The signature was added later, when the paint was already old and cracked.", ok: true, result: "Paint needs years to crack. If the gold ran INTO the cracks, then the cracks were there first. So the picture is old, and it's the SIGNATURE that is new! “How interesting,” says Cressida Fray. She's gone quite white, which here is dangerous. “You might look at the frame,” she says, very low. “The old one. I had it… it was replaced.” Then she goes away quickly, and all her keys ring." },
          { text: "The whole painting is new.", ok: false, result: "New paint hasn't got cracks! The picture is OLD. But the gold ran down into the cracks, so the cracks were there first: it's the SIGNATURE that is new. “How interesting,” says Cressida Fray. She's gone quite white. “You might look at the frame,” she says, very low. “The old one. It was replaced.” Then she goes away quickly, and all her keys ring." },
          { text: "The gold is of bad quality.", ok: false, result: "The gold is excellent. Look at where it has GONE: down into the cracks. So the cracks were there first. The picture is old, and it's the SIGNATURE that is new! “How interesting,” says Cressida Fray. She's gone quite white. “You might look at the frame,” she says, very low. “The old one. It was replaced.” Then she goes away quickly, and all her keys ring." },
        ] },
      { type: "fight", at: "gilded_frames", foes: [duelist], go: "Find the old frame at the Gilded Frames", text: "You find it lying on its face, behind all the others, as if somebody had wanted it to be hard to find. But there's a knight standing on it. He's gold from his feather down to his boots, and he's stepped out of a frame that is still swinging. “Never has a stranger passed me without crossing swords!” he says. You tell him that you only want to read the back of a frame. “Then read it afterwards,” says the knight, “if there IS an afterwards!”", won: "“Well fought!” he says, delighted, and he climbs back into his frame and holds perfectly still. You turn over the old one. On the back, in charcoal, somebody has written: “TO LINNET, BY WHOSE HAND WE STAND HERE.” It's signed by all nine of the Founders. Who on earth is Linnet? The miller writes down everybody who's ever had an ounce of colour. The mill is on the other side of the village." },
      { type: "read", at: "pigment_mill", title: "The colour book", prop: "ui_read", go: "Look in the colour book at the Pigment Mill",
        text: [`Imogen Lunt blows the red off an old book and finds the page.

“MARCH. Mr Tarrow: away. Gone to the sea to paint waves.
APRIL. Mr Tarrow: still away.
APRIL. Linnet Shaw, his apprentice: rose, brown, cream, and a very little green. ‘For nine faces,’ she says.
MAY. Mr Tarrow: home. He bought nothing. He looked ill.”

“I remember her,” says Imogen Lunt slowly. “A small thing, with a left hand always in her pocket. It was covered in paint. She was ashamed of it.” She shuts the book. “I haven't thought of her in years. Isn't that funny? Nobody has.”`,
        `Imogen Lunt blows the red dust off an old book and moves her blue finger down the page.

“March,” it says. “Mr Tarrow is away. He has gone to the coast to paint waves. April. Mr Tarrow is still away. April. Linnet Shaw, who is learning to paint with him: pink, brown, cream and a little green. ‘It is for nine faces,’ she says. May. Mr Tarrow is home. He bought nothing. He looked ill.”

“Now I remember her,” says Imogen Lunt slowly. “A very thin girl. She always kept her left hand in her pocket, because it was covered in paint, and she was ashamed of it.” She closes the book. “I haven't thought about her for years. It's strange. I don't think that anybody has.”`,
          `Imogen Lunt blows the red off an old ledger, and runs a blue finger down the page.

“March,” it says. “Mr Tarrow, away; gone to the coast to do waves. April. Mr Tarrow, still away. April. Linnet Shaw, his apprentice: rose, umber, cream, and a very little green. ‘It's for nine faces,’ she says. May. Mr Tarrow, home. Nothing wanted. Looked ill.”

“I do remember her, now that I see it,” says Imogen Lunt slowly. “A slip of a thing. She'd always got her left hand in her pocket. It'd be all over paint, and it was that she was ashamed of.” She closes the book. “It must be years since I gave her a thought,” she says. “It's an odd thing. I don't believe that anybody has.”`],
        question: "Who painted the portrait?",
        choices: [
          { text: "Linnet Shaw. Tarrow was away when the colours for nine faces were bought.", ok: true, result: "Not only was he away: he came home, and saw it, and looked ill. It was better than anything of his. “TO LINNET, BY WHOSE HAND WE STAND HERE.” So the portrait is real. It just isn't HIS. Somebody put his name on it, years later. Who? There's a man in the village who has sold a false picture before. His name is Basil Bisk. Everybody will tell you that it was him." },
          { text: "Osmund Tarrow, when he came home in May.", ok: false, result: "“He bought NOTHING.” And in April he was at the sea! It was his apprentice who bought the colours “for nine faces”. LINNET. “By whose hand we stand here.” So the portrait is real. It just isn't HIS. Somebody put his name on it, years later. Who? There's a man in the village who has sold a false picture before. His name is Basil Bisk." },
          { text: "Imogen Lunt.", ok: false, result: "She'd have told you. Loudly! Look at April: Tarrow is away, and his apprentice buys colours “for nine faces”. LINNET. “By whose hand we stand here.” So the portrait is real. It just isn't HIS. Somebody put his name on it, years later. Who? There's a man in the village who has sold a false picture before. His name is Basil Bisk." },
        ] },
      { type: "talk", at: "varnish_town", npc: BISK, go: "Question Basil Bisk in Lower Varnish",
        scene: "In the small, wet-painted workshop of Basil Bisk, a copyist who once sold a fake. Everybody blames him. He wrote the unsigned note, and he knows that the varnish over the signature is amber varnish, which only the curator can get. The player questions him.",
        open: ["“It wasn't me,” says Basil Bisk, as he opens the door. He laughs, not very well. “I say that every morning. It saves time. What wasn't it this time?”",
          "“It wasn't me,” says Basil Bisk as he opens the door. He copies pictures for a living, and he once sold a copy as if it was the real one. He laughs nervously. “I say that every morning. It saves time. What haven't I done today?”",
          "“It wasn't me,” says Basil Bisk, opening the door. He gives a laugh that isn't up to much. “I start every day with that. It saves time. What is it that I haven't done?”"],
        goals: [
          { id: "note", text: "Ask if he wrote the note", rule: "The player has asked whether he wrote the anonymous note." },
          { id: "hand", text: "Find out which hand he uses", rule: "The player has asked about his hand, or how he paints." },
          { id: "amber", text: "Ask about the gold signature", rule: "The player has asked about the signature, the varnish or who could have added it." },
        ],
        script: [
          { say: ["On his table there's a pen, and some paper. It's the same paper as the note.", "There is a pen on the table, and some paper. You have seen that paper before.",
          "There's a pen lying on the table, and a pad of paper. It's a paper that you've seen before."], options: {
            easy: [
              { text: "“Was it you who wrote the note?”", ok: true, why: "“Was it you WHO…?” Direct, and friendly enough. He sits down on a wet chair." },
              { text: "“Was you who wrote the note?”", ok: false, why: "“Was IT you who wrote the note?”" },
              { text: "“Was it you who write the note?”", ok: false, why: "Past: “was it you who WROTE…?”" }],
            mid: [
              { text: "“Was it you who wrote the note?”", ok: true, why: "“Was it you who…?” puts the emphasis on the person." },
              { text: "“Was it you which wrote the note?”", ok: false, why: "For a person we use “who”." },
              { text: "“Were it you who wrote the note?”", ok: false, why: "With “it” we use “was”." }],
            full: [
              { text: "“Only somebody who's been wrong before would've left out his name.”", ok: true, why: "“Would've left out”: you're guessing about the past, and kindly. He sits down on a wet chair." },
              { text: "“Only somebody who's been wrong before would left out his name.”", ok: false, why: "“Would HAVE left out.”" },
              { text: "“Only somebody whose been wrong before would've left out his name.”", ok: false, why: "“WHO'S been wrong” = who has. “Whose” = of whom." }] } },
          { say: ["“Who'd believe me?” says Bisk. “I sold one bad copy, once. One! I saw the gold in the cracks, and I didn't dare say it.” He's picked up a brush without thinking. It's in his right hand.", "“And who would have believed me?” says Bisk. “I sold one false picture. One, in my whole life! I saw the gold in those cracks, and I wasn't brave enough to say it.” Without thinking, he picks up a brush. He picks it up with his right hand.",
          "“And who'd have believed me?” says Bisk. “One dud I sold. One, in my entire life! I'd seen the gold in those cracks, and I hadn't the nerve to say so.” He's picked up a brush, out of habit. He's picked it up with his right hand."], options: {
            easy: [
              { text: "“So you don't paint with your left hand?”", ok: true, why: "Clear. “Never,” he says. “Nor did Tarrow. Why?” And then he understands." },
              { text: "“So you don't paint with the left hand of you?”", ok: false, why: "“With YOUR left hand.”" },
              { text: "“So you not paint with your left hand?”", ok: false, why: "“You DON'T paint…?”" }],
            mid: [
              { text: "“So you don't paint with your left hand?”", ok: true, why: "A question with the form of a statement, to check something." },
              { text: "“So you don't paints with your left hand?”", ok: false, why: "After “don't” we use the verb without “s”." },
              { text: "“So you aren't paint with your left hand?”", ok: false, why: "The present simple negative uses “don't”." }],
            full: [
              { text: "“Neither you nor Tarrow ever painted left-handed, did you?”", ok: true, why: "“Neither… nor… ever”: one negative only, and a positive tag. “Never,” he says. And then he understands." },
              { text: "“Neither you nor Tarrow never painted left-handed, did you?”", ok: false, why: "“Neither” is negative already: “ever”, not “never”." },
              { text: "“Neither you or Tarrow ever painted left-handed, did you?”", ok: false, why: "“Neither… NOR…”" }] } },
          { say: ["“A left hand,” says Bisk. “Linnet!” He puts the brush down very gently. “Then the only lie in it is the name.”", "“Left hand,” says Bisk. “Linnet. Oh, little Linnet!” He puts the brush down very carefully. “Then the picture isn't false at all. Only the name is false.”",
          "“Left-handed,” says Bisk. “Linnet. Good Lord, little Linnet!” He lays down the brush as if it might wake somebody. “Then there's nothing false about it at all. Apart from the name.”"], options: {
            easy: [
              { text: "“Who could put gold on it so many years later?”", ok: true, why: "The right question. He looks at the door, and then he tells you." },
              { text: "“Who could to put gold on it so many years later?”", ok: false, why: "After “could”, no “to”: “who could PUT”." },
              { text: "“Who could put gold on it so much years later?”", ok: false, why: "Years can be counted: “so MANY years”." }],
            mid: [
              { text: "“Who could put gold on it so many years later?”", ok: true, why: "“Who could…?” asks about possibility." },
              { text: "“Who could to put gold on it so many years later?”", ok: false, why: "After “could” there is no “to”." },
              { text: "“Who did could put gold on it so many years later?”", ok: false, why: "With “could” we don't use “did”." }],
            full: [
              { text: "“What I can't work out is who'd have been able to add it.”", ok: true, why: "“What I can't work out is who…” He looks at the door, and then he tells you." },
              { text: "“What I can't work out is who would have been able add it.”", ok: false, why: "“Able TO add it.”" },
              { text: "“What I can't work it out is who'd have been able to add it.”", ok: false, why: "“What” is the object already: no “it”." }] } },
        ],
        end: ["“There's amber varnish over that gold,” says Bisk. “I smelt it. Nobody in the village has any. It's kept in a cupboard in the Salon. There's one key.” He doesn't say whose. “She isn't a thief,” he says. “She loves that picture. She dusts it with her own scarf. But ten years ago there wasn't enough room, and they decided to keep only the pictures which were signed by the master. The others were scraped, and painted over.” He looks at his hands. “What would YOU have done?” asks Basil Bisk.",
          "“Somebody has put amber varnish over the gold,” says Bisk. “I know that smell. There is none in the village. It is kept in a cupboard in the Salon, and there is only one key.” You can guess who has it. “She isn't a bad person,” he says. “She loves that picture. She cleans it with her own scarf. But about ten years ago there wasn't enough space, and they decided to keep only the pictures with the master's name. The others were cleaned off and used again.” He looks at his hands. “What would you have done?” asks Basil Bisk.",
          "“That's amber varnish that's gone over the gold,” says Bisk. “I'd know the smell anywhere. There's not a drop of it in the village. It lives in a cupboard at the Salon, and there's the one key.” He leaves it to you to say whose. “She's no crook,” he says. “She worships that picture. It's her own scarf that she dusts it with. Only about ten years back they were short of space, and it was decided that nothing was to be kept unless it had the master's name on it. The rest were scraped down and used again.” He looks at his hands. “What would you have done?” asks Basil Bisk."],
        fail: "“It wasn't me,” says Bisk, and he begins to close the door. He's heard that tone of voice before. Try again. He does want to tell somebody." },
      { type: "choose", at: "varnish_town", save: "hand", go: "Tell the village what you've found", npc: FRAY,
        text: [`Everybody's in the square. Cressida Fray is standing in front, very straight, with her keys in her hand. She's already taken them off her belt.

“Not once did I touch the painting,” she says. “Only the corner. They'd have scraped it off by the evening. Nine faces! What I did was write one name.” Her voice is nearly steady. “I've been to look at it every day. I've never been able to look at that corner.”

They don't know yet what she means. They're waiting for you.

If you tell them, they'll have to learn that their great treasure was made by somebody whom they've all forgotten. And Cressida Fray will lose the only thing that she loves.

If you say that it's a Tarrow, everybody will go home happy. Linnet Shaw has been forgotten for forty years. She won't notice.`,
        `The whole village is in the square. Cressida Fray is at the front, very straight, with her keys in her hand. She has already taken them off her belt.

“I never touched the painting,” she says. “Only the corner. They would have destroyed it by the evening. Nine faces! All I did was write a name.” Her voice almost breaks. “I go to look at it every day. That corner is the one thing that I can't look at.”

The people don't know yet what she is talking about. They are waiting for you.

If you tell them the truth, they must accept that their best picture was painted by a girl that nobody remembers. And Cressida Fray will lose the only thing that she loves.

If you say that Tarrow painted it, everybody can go home happy. People forgot Linnet Shaw forty years ago. She will never know.`,
          `The whole square's full. Cressida Fray's at the front, very upright, with her keys in her hand. She's already had them off her belt.

“At no point did I touch the painting,” she says. “It was only the corner. They'd have had it scraped down by the evening. Nine faces! All I did was write a name.” Her voice very nearly holds. “There isn't a day that I don't go and look at it. That corner's the one thing I can't look at.”

They've no idea yet what she's talking about. It's you they're waiting for.

Tell them, and they'll have to take in that the finest thing they own was made by somebody that not one of them remembered. And it'll cost Cressida Fray the only thing that she cares about.

Say it's a Tarrow, and they can all go home happy. Linnet Shaw's been forgotten for forty years. It isn't as though she'd notice.`],
        question: "What do you tell them?",
        choices: [
          { id: "linnet", text: "“It's real. It was Linnet Shaw who painted it.”", result: "It's so quiet that you can hear paint dry. Then the old baker says: “Left hand in her pocket.” “She did my nose,” says somebody. “It was HER who did my nose!” Cressida Fray gives her keys to Basil Bisk, who drops them. She takes out her scarf, and a drop of something clear, and she cleans one corner herself. Under the gold there's another name, very small, as though it was sorry to trouble you. The next morning, on a wall that was blank, there's a charcoal drawing of a bird. Nobody knows who did it. It leans to the left.", gift: { shards: 7 } },
          { id: "quiet", text: "“It's by Osmund Tarrow. It says so.”", result: "They cheer. They carry you round the square, and you get paint on your trousers. From today the shops of Lower Varnish have a special price for you. Cressida Fray shakes your hand, and hers is cold. “Thank you,” she says. “I think.” Basil Bisk doesn't come out. On your way home you pass the Salon, and through the window you see the nine Founders. They've stopped looking as if they might laugh.", gift: { shards: 10 } },
        ] },
    ],
    epilogueOn: "hand",
    epilogue: { linnet: "The label under the Portrait has been changed. There was only room for one name, so they made a bigger label. People still go there when they're unhappy.", quiet: "The Portrait is still by Osmund Tarrow. Somebody goes on pushing notes under the door. They're blank now." },
    reward: { xp: 295, shards: 12, items: ["scroll", "amulet"], piece: "tarrow_loupe", best: ["potion"] },
  },

  m19_4: {
    code: "M19-4", bestAt: 6, title: "Where the Paint Runs Out", kind: "The white", minutes: 16, after: ["m19_1", "m19_2", "m19_3"],
    about: "People are disappearing, and where they stood there's only blank canvas.",
    intro: [`Hunter,

The letters from the painting are getting shorter, and there are white places in them.

For some weeks people there have been disappearing. In the morning there's a white patch where they were, with a clean edge, like a cut. At first it was a goat, and then a fence. Last night it was three people at the same time, in the Crooked Salon.

They aren't dead. They aren't anywhere. It's as if they'd never been painted.

There's a white, empty space at the top of the picture, where Tarrow never painted anything. They think that it's growing.

I don't think so. White doesn't grow. Somebody has to wipe.

Go and see which way the marks lead. Take your best words with you. In there, people who speak softly are getting hard to see.`,
      `Hunter,

The letters from the painting are getting shorter, and now they have white spaces in them.

For some weeks people there have been disappearing. In the morning there is a white shape where they were, with very clean edges. First it was a goat, then part of a fence. Last night three people disappeared together in the Salon, the room where the pictures hang.

They aren't dead. They are simply nothing, as if nobody had ever painted them.

The painter left a white part at the top of the picture, and most people think that the white is growing.

I don't believe it. White paint doesn't grow. Somebody must be wiping.

Follow the marks. And speak strongly. The people who speak quietly are becoming difficult to see.`,
          `Hunter,

The letters from the painting have been getting shorter, and there've begun to be white places in them.

It's some weeks now since people there started to disappear. By morning there's a white patch where they'd been, as clean at the edges as if it'd been cut. To begin with it was a goat, and after that a length of fence. Last night it was three people at one go, in the Crooked Salon.

It isn't that they're dead. They're not anything. They might never have been painted.

There's a stretch at the top of the picture that Tarrow left white, and the general view is that it's spreading.

I can't say I believe it. White doesn't spread. Somebody's got to be doing the wiping.

See where the marks lead you. And take your strongest words along. It's the ones who speak softly that are getting hard to make out.`],
    steps: [
      { type: "read", at: "crooked_salon", title: "The three who are gone", prop: "mural", go: "Look at the white patches in the Crooked Salon",
        text: [`There are three white shapes on the floor. The people who are left are standing with their backs to the wall.

“It was the lamplighter who went first,” whispers one of them. “I was talking to him. I got as far as ‘Good ev…’”
“There was no noise,” says another. “No sooner had I turned my head than she was gone.”
“It smelt of chalk,” says a child.

You kneel. The edges are clean, but in the first patch there's something left. Under the place where the lamplighter was, on the bare canvas, there's a line. It's reddish brown. It's very old. It goes from one patch to the next, and to the next.`,
        `There are three white shapes on the floor. The people who are still there are all standing with their backs against the wall.

“The man who lights the lamps went first,” one of them whispers. “I was talking to him. I had got as far as ‘Good ev’.”
“There was no noise,” says another. “I only turned my head, and she wasn't there.”
“It smelt of chalk,” says a child.

You get down on your knees. The white shape is very clean, but it isn't completely empty. Where the man was standing, there is an old reddish-brown line. It goes from that shape into the next one, and into the one after that.`,
          `There are three white shapes on the floor. Those who are left have all got their backs against the wall.

“It was the lamplighter that went first,” one of them whispers. “I was in the middle of talking to him. I'd got as far as ‘Good ev’.”
“There wasn't a sound,” says another. “Hardly had I turned my head when she wasn't there.”
“It smelt of chalk,” says a child.

You get down on your knees. The edges are perfectly clean, but it isn't altogether bare. There, on the canvas, where the lamplighter had been standing on top of it, there's a line. It's a sort of reddish brown, and it's old. It runs on out of that patch, and into the next, and into the one after.`],
        question: "What have you found?",
        choices: [
          { text: "There was already a drawing under the people. Somebody was here before them.", ok: true, result: "“Smelt of chalk”! Painters draw in red chalk FIRST, and then they paint on top. The lamplighter wasn't the first thing in this place. There's something older under him, and it's much, much bigger than he was. “Then what's it a drawing OF?” asks the child. You'd need to see it from a long way up. You wipe your hands. Outside there are drops of colour on the road. They lead to the river." },
          { text: "The lamplighter wrote a message.", ok: false, result: "It's too old for that, and too long: it goes under all three of them. And it “smelt of CHALK”. Painters draw in red chalk FIRST, and then they paint on top. So there was already something here, and it's much bigger than a lamplighter. You'd need to see it from a long way up. Outside there are drops of colour on the road. They lead to the river." },
          { text: "It's a crack in the floor.", ok: false, result: "A crack isn't made of chalk! The child smelt it. Painters draw in red chalk FIRST, and then they paint on top. So there was already something here, under the people, and it's much bigger than they were. You'd need to see it from a long way up. Outside there are drops of colour on the road. They lead to the river." },
        ] },
      { type: "read", at: "turpentine_ford", flag: "fixative", title: "The fisherman who stays", npc: { name: "The fisherman", sprite: "npc_fisher" }, go: "Follow the drops of colour to Turpentine Ford",
        text: [`A man's fishing in the middle of the river. It should have washed him white years ago. But he's as bright as a parrot.

“They came by in the night,” he says. “Those three. What was left of them. The river was carrying them uphill, to the white.” He pulls in his line. “She tried it with me too. She put out a finger. And I said to her: ‘It's ME that's fishing here.’ And she couldn't.

“You see, it's the pale ones that she can take. The ones who say, ‘Oh, don't mind me.’ If you want to stay, you must put your weight on it. Not ‘I'm here.’ HERE I AM.”`,
        `A man is fishing in the middle of the river. This river removes paint, so he should have lost all his colours years ago, but he is as bright as a parrot.

“They passed in the night,” he says. “The three of them, or what was left of them. Something was taking them up the hill, to the white.” He pulls in his line. “She tried to take me too. She put out one finger. ‘It is me that is fishing here,’ I said, very strongly. And she couldn't do it.

“She can only take the weak ones, the ‘don't mind me’ people. If you want to stay, you must put weight on your words. It isn't enough to say ‘I'm here’. You should say ‘Here I am’.”`,
          `There's a man fishing in midstream. By rights the river ought to have had every scrap of colour off him years ago, and he's as bright as a parrot.

“They came past in the night,” he says. “The three of them, or as much as there was. Uphill, it was taking them, towards the white.” He winds in his line. “She had a go at me and all. Put out a finger. ‘It's me that's fishing here,’ I said. And she couldn't do it.

“It's the faint ones that she can manage, see. The ‘don't mind me’ ones. If you mean to stay put, you've got to lean on it. It's no good saying ‘I'm here’. Here I am, you want to say.”`],
        question: "Which sentence would hold you in the picture?",
        choices: [
          { text: "“It is I who am standing here, and here I stay.”", ok: true, result: "It's as if your boots had grown roots. The river pushes at your knees and goes round them. “That's it,” says the fisherman. “She won't shift you with a spade.” He said “she”, you notice. Twice. “Oh, yes,” he says. “She's a lady. Half a lady. I didn't like to stare. I don't believe that anybody ever had.”" },
          { text: "“I think I'm more or less here, sorry.”", ok: false, result: "Your left foot goes white to the ankle! “OUT!” shouts the fisherman, and he hooks you by the collar with his rod. On the bank your foot comes slowly back. You can go back to him and practise. He said “she”, you notice. “She's a lady,” he says. “Half a lady. I didn't like to stare.”" },
          { text: "“Nobody is here.”", ok: false, result: "You disappear up to the waist! “OUT!” shouts the fisherman, and he hooks you by the collar with his rod. It takes ten minutes on the bank, in the sun, before you've got knees. You can go back to him and practise. He said “she”, you notice. “She's a lady,” he says. “Half a lady. I didn't like to stare.”" },
        ] },
      { type: "fight", at: "charcoal_wood", foes: [hound], go: "Help the people who are running to Charcoal Wood", text: "Half of the village is running through the trees, with chairs on their heads. They think that they'll be safe where there's no colour to lose. But something has smelt them. It comes low over the ground, black, and it has no edges. Wherever it runs, it leaves a grey smear, and if it touches you, you smear too. The postman steps in front of the children. He holds up his letter bag. It isn't a very big bag. You step in front of the postman.", won: "It breaks up into dust, and the wind takes it. They come out from behind the trees, and they count one another, twice. “From the hill you can see the whole country,” says the postman. “My round starts there. I went up this morning, and I looked at the white places, and I didn't like it.” He swallows. “They've got a SHAPE,” he says." },
      { type: "read", at: "vanishing_point", flag: "outline", title: "The shape of the white", prop: "ui_match", go: "Look at the country from the Vanishing Point",
        text: [`You stand where Tarrow's chair stood, and look down.

There's a white patch at the Salon. There's another where the goat was. There's one by the river, long and thin, with five short ones at the end of it.

One patch means nothing. But you close one eye, and you join them up with your finger. A long arm. A hand, with five fingers. A shoulder, just where the bakery is. The road to the mill is the edge of a dress.

She isn't IN the country. The country's on top of her.

And she hasn't uncovered her face yet. Where her face should be there's still something painted. It's the hill that you're standing on.`,
        `You stand where the painter used to put his chair, and you look down.

There is a white shape at the Salon, another where the goat was, and a long thin one by the river with five short ones at the end.

One by one they mean nothing. But you close one eye and join them with your finger. There is an arm. There is a hand with five fingers. There is a shoulder, where the bakery is. The road to the mill is also the bottom of a dress.

She isn't inside the country. The country is on top of her.

The only part that she hasn't uncovered yet is her face. Something is on top of it, and it is the hill where you are standing.`,
          `You take up your position where Tarrow's chair used to be, and look down.

There's a white patch at the Salon, and there's another where the goat used to be. There's a long thin one down by the river, with five short ones at the end of it.

Taken one at a time, they're nothing. But you shut one eye, and join them up with a fingertip. There's an arm. There's a hand, with five fingers to it. That's a shoulder, just where they've put the bakery. That's not only the road to the mill: it's the hem of a dress.

It isn't that she's in the country. It's that the country's on top of her.

What she's still got to uncover is the face. Where that should come there's something in the way, and it's the hill that you're standing on.`],
        question: "Who is she?",
        choices: [
          { text: "The first figure that Tarrow painted. He covered her with the village.", ok: true, result: "There's a word for it: when an old picture begins to show through a new one. Painters call it a “pentimento”. It means that somebody was sorry. You draw the whole outline on the back of the letter, and you mark which parts are really her, and which are only other people's roofs. You get down from the hill quite fast. You've just felt it breathe in." },
          { text: "A giant who has eaten the village.", ok: false, result: "She doesn't eat them: she's UNDER them. The country has been painted on top of her! But at that moment the hill moves under your feet, very slightly, like a chest when somebody breathes in. You're down at the bottom before you know it, and your drawing's blown away. You can go up again. Carefully." },
          { text: "It's only a coincidence.", ok: false, result: "Five fingers? She's been there all the time. The country has been painted on top of her! But at that moment the hill moves under your feet, very slightly, like a chest when somebody breathes in. You're down at the bottom before you know it, and your drawing's blown away. You can go up again. Carefully." },
        ] },
      { type: "choose", at: "bare_canvas", go: "Go to the edge of the Bare Canvas", title: "The edge of the white", prop: "shrine",
        text: [`The road becomes a sketch of a road, and then a line, and then it stops. After that there's only white.

There's somebody out there. She's sitting with her back to you, and she's as big as a church. She's holding something up in front of her. It's a hand mirror. It was painted for somebody a good deal smaller.

She has one eye. You can see it in the mirror. It's beautiful, and it's looking at the place where the other should be.

Round her on the white, in a neat row, there are little things that she's wiped off and hasn't thrown away. There's a hat. There's a lamplighter's pole. There's a goat's bell. She has put them down very carefully, one beside the other, as you do with things that belong to other people.`,
        `The road becomes a drawing of a road, then a charcoal line, and then it stops. After that everything is white.

Somebody is out there. She has her back to you, and even sitting down she is as tall as a church. She is holding a small mirror.

She has only one eye. You can see it in the mirror. It is a beautiful eye, and it is looking at the place where the other eye should be.

Next to her there is a neat line of small things that were left over after she wiped people away, and she hasn't thrown them away. There is a hat, the long stick of the man who lights the lamps, and the bell of a goat. She has put them down very carefully, as you do with things that belong to other people.`,
          `The road turns into a drawing of a road, and then into a charcoal line, and then there isn't one. Beyond that it's white.

There's somebody out there. She's got her back to you, and even sitting down she's the height of a church. She's holding something up in front of her, and it turns out to be a hand mirror. It was clearly painted for a much smaller person.

She's got one eye. You can see it in the glass. It's a beautiful eye, and what it's looking at is the place where there ought to be another.

There's a neat row of little things on the white beside her, that have come away in the wiping, and that she hasn't thrown out. There's a hat. There's a lamplighter's pole, and the bell off a goat. She's set them down with great care, side by side, the way one does with things that are somebody else's.`],
        question: "She hasn't seen you. What now?",
        choices: [
          { text: "“You've got a very fine arm,” you say. And then you run.", result: "The mirror stops. She turns her head, slowly, and there's nobody there. But for the whole of that night nobody disappears. She's sitting out on the white with her arm in the light of the moon, turning it this way and that. Get ready, and come back when you feel strong enough." },
          { text: "Take back the lamplighter's hat, and go quietly.", result: "You hang it on its hook in the Salon. There's a white patch below it. In the morning the hat's been moved: it's lying on the patch, exactly in the middle, as if somebody had wanted to say that they were sorry, and had got the wrong place. Get ready, and come back when you feel strong enough." },
        ] },
    ],
    reward: { xp: 375, shards: 18, items: ["potion", "aegis"], piece: "tarrow_brush", best: ["amulet"] },
  },

  // Solo toca cuando la última misión ha dejado algo pendiente en el lienzo blanco.
  m19_5: {
    code: "M19-X", hunt: true, title: "What Was Underneath", kind: "Boss hunt", minutes: 15, after: ["m19_4"], bestAt: 9,
    about: "Go back to the Bare Canvas, where the paint runs out.",
    intro: [`Hunter,

It's still going on. It was the bakery on Monday. The baker got out through the window, with his pillow.

They've begun to paint each other's names on each other's backs, in case somebody has to be remembered.

There is nothing to find out this time. Go in by the torn corner, walk to the end of the paint, and go on when you are ready.

If something was missing the last time, you can still look for it on the way. When you arrive, you will see a list of what helps you and what you don't have.

Take potions. Good luck.`,
      `Hunter,

It hasn't stopped. On Monday the bakery disappeared. The baker escaped through the window, with his pillow.

People are painting each other's names on each other's backs, so that they will be remembered.

There is nothing else to discover. Go in through the torn corner, walk to the place where the paint ends, and go further when you feel ready.

If there was something that you didn't manage to do last time, you can still do it on the way. When you arrive, you will see a list of the things that will help you and the things that you don't have.

Take some potions with you. Good luck.`,
          `Hunter,

It hasn't stopped. On Monday it was the bakery that went. The baker got out by the window, pillow and all.

They've taken to painting one another's names on one another's backs, in case there should be any remembering to be done.

There's nothing left to be found out. Go in by the torn corner, keep on to where the paint gives out, and go further when you feel ready.

If there was anything you had to do without last time, it's still out there and worth a detour. When you arrive you'll see a list of what you have on your side and what you're missing.

Take potions. Good luck.`],
    steps: [{ type: "lair", at: "bare_canvas", go: "Walk out onto the white and face her" }],
    reward: { xp: 340, shards: 18, items: ["potion", "amulet"] },
  },
};

// Sucesos de los puntos del cuadro. Acertar da el premio; fallar cuesta algo de vida.
export const TARROW_EVENTS = [
  { title: "Wet paint", prop: "ui_read", prize: { shards: 3 },
    text: ["There's a bridge, and a sign: “UNDER NO CIRCUMSTANCES MAY YOU STEP ON THE BLUE STONES.” The bridge has blue stones and grey stones. The blue ones look much drier.",
      "There is a bridge with a sign. “Under no circumstances must you step on the blue stones,” it says. The bridge has blue stones and grey stones. The blue ones look drier.",
          "There's a bridge with a sign on it. “Under no circumstances are the blue stones to be stepped on,” it says. The bridge is made of blue stones and grey ones. It's the blue that look the drier."],
    question: "How do you cross?",
    choices: [{ text: "On the grey stones only.", ok: true, result: "“UNDER NO CIRCUMSTANCES”: never, whatever happens. You hop from grey to grey. Behind you a bird lands on a blue one, and it isn't a bird any more: it's a splash. On the other side there are three shards, left by somebody who'd hopped too." },
      { text: "On the blue stones. They look dry.", ok: false, result: "They aren't stones. They're holes, very well painted. He was good at water." },
      { text: "It depends on the circumstances.", ok: false, result: "“Under NO circumstances”! You discuss it with the sign for so long that the bridge gets tired." }] },
  { title: "The vain mirror", prop: "ui_match", prize: { items: ["potion"] },
    text: ["A mirror is leaning on a tree. “Say something about me,” it says. “Say it with FEELING. The last one said that I was ‘quite clean’.” There's a potion hanging on its corner.",
      "There is a mirror leaning against a tree. “Say something nice about me,” it says. “And say it with strong feeling. The last person said ‘quite clean’.” A potion is hanging from one corner.",
          "There's a mirror propped against a tree. “Pay me a compliment,” it says. “And do put your back into it. ‘Quite clean’, the last one said.” There's a potion hanging from one of its corners."],
    question: "What do you say?",
    choices: [{ text: "“Never have I looked so good!”", ok: true, result: "“NEVER HAVE I”!” it repeats, and it goes all misty. It asks you to say it again, slower. When you leave, you've got the potion, and you do look rather good." },
      { text: "“You are a mirror.”", ok: false, result: "It shows you yourself from behind, in a bad light, at the age of eighty. You walk into the tree." },
      { text: "“Never I have looked so good!”", ok: false, result: "“Never HAVE I!” screams the mirror. It turns you round, as you should have done with the verb." }] },
  { title: "The unfinished cat", prop: "ui_mistakes", prize: { items: ["scroll"] },
    text: ["A cat's sitting on a wall. It has a head, two front legs and nothing else. “It's not the TAIL that I miss,” it says. “It's not the back legs, either. It's what they were FOR.” It's looking at the top of the wall. There's a scroll there.",
      "A cat is sitting on a wall, or rather the front half of a cat. “I don't miss my tail,” it says. “And I don't really miss my back legs. What I miss is what I used them for.” It is looking up at the top of the wall, where there is a scroll.",
          "There's a cat on a wall, or the front half of one. “It isn't the tail that I miss,” it remarks. “Nor is it the back legs, come to that. It's what I used them for.” It's gazing up at the top of the wall, where there's a scroll."],
    question: "What does it miss?",
    choices: [{ text: "Jumping. I'll lift it up.", ok: true, result: "It weighs half as much as a cat. You lift it onto the top, and it sits there with its eyes closed, being high up. It pushes the scroll off with one paw, slowly, looking at you. Now it's a whole cat." },
      { text: "Its tail. I'll draw one.", ok: false, result: "“It's NOT the tail that I miss.” It looks at your drawing. It has only got front claws, but those were finished." },
      { text: "Mice.", ok: false, result: "“Do I LOOK as if I'd anywhere to put a mouse?” says the cat. It's a fair point, and so are its teeth." }] },
  { title: "Two painters, one easel", npc: "npc_bisk", prize: { shards: 3 },
    text: ["Basil Bisk is standing with two pictures of the same apple. “One of them's mine, and the other's the real one,” he says. “I've mixed them up. It was the REAL one that had a worm in it. I left the worm out. I felt sorry for it.”",
      "Basil Bisk is showing you two pictures of the same apple. “One is the original and the other is my copy,” he says. “But I have forgotten which is which. The real apple had a worm in it. I didn't paint the worm in mine. I didn't have the heart.”",
          "Basil Bisk is standing there with two pictures of the same apple. “That's the original, and that's my copy,” he says. “Or it's the other way round; I've got them muddled. It was the original that had the worm in it. I'd left mine out. I hadn't the heart.”"],
    question: "Which one is Bisk's copy?",
    choices: [{ text: "The apple without a worm.", ok: true, result: "“It was the REAL one that had a worm.” So his is the one without. He's so happy that he gives you three shards. “It's the first time I've ever been glad to know which was the fake,” he says. The worm waves." },
      { text: "The apple with a worm.", ok: false, result: "He signs it. The worm, which is by Osmund Tarrow, is deeply offended, and it's bigger than it looked." },
      { text: "Both of them.", ok: false, result: "“Both?” says Bisk, and he drops the easel. It's on your foot. It's a real easel." }] },
];
