// Lo que puede pasar en los puntos pequeños de los caminos (sin DOM). No tiene que ver con la misión y no se sabe hasta llegar.
// Los sucesos con pregunta son los de la zona (eventsOf en world-data.js).

/** Reparto en %. Lo que falta hasta 100 es un tramo tranquilo, con una frase. */
export const ROAD = { foe: 10, item: 10, dog: 5, shards: 8, event: 8, choice: 10, chest: 4, bump: 5 };
export const FORK = 60; // en un cruce, probabilidad de que haya una decisión (CHOICES); si no, lo mismo que en un tramo
export const FINDS = ["potion", "potion", "scroll", "aegis"];

const ANY = {
  quiet: [
    "Nothing happens. You are almost disappointed.",
    "Someone has written “Turn back” on a stone. Someone else has corrected the spelling.",
    "You find a left boot. A little further on, you find another left boot.",
    "A crow follows you for a while, realises you have no food and leaves without a word.",
    "You practise what you will say when you get home. It sounds better every time.",
    "You have the feeling that you are being watched. It is a snail.",
    "There is a hat on the ground. You lift it carefully. There is nobody under it.",
    "You step aside to let an old woman pass. She was not there when you turned round.",
    "Two beetles are fighting over a crumb. You decide not to get involved.",
    "Someone has built a tiny house out of stones, and left the light on.",
  ],
  item: ["Someone left in a hurry and dropped this.", "It was under a loose stone, wrapped in a cloth.", "A dead traveller is still holding it. He won't mind.", "It is hanging from a branch, with a label: “Take one.”"],
  shards: ["Something shines between the stones.", "There is a hole in somebody's purse, and you have been following it for a while.", "A small box, a broken lock and nobody around."],
  bump: ["You put your foot in a trap that was meant for something bigger.", "The edge of the path gives way, and you go with it.", "A swarm of flies with teeth finds you interesting."],
};
const OWN = {
  marches: {
    quiet: ["A sign says “Danger of”. You will have to imagine the rest.", "An owl asks “Who?”. You tell it. It asks again.", "A lantern hangs from a tree, still warm.", "The fog opens for a moment, and closes when it sees you."],
    item: ["It is inside a letter box in the middle of nowhere."], bump: ["A root moves just as you step over it."],
  },
  mogun: {
    quiet: ["You see a lake. It sees you too, and disappears.", "The bones of something enormous make a comfortable seat.", "Your shadow is a little behind you. You wait for it.", "A lizard does three push-ups, looks at you and does another one."],
    item: ["It is half buried in the sand, next to a pair of very old sandals."], bump: ["The sand is deeper than it looks, and hotter."],
  },
  tenth: {
    quiet: ["You count the pumpkins by the road. There are eleven. You count them again. There are ten.", "The wind goes through the barley, and for a moment it sounds like people eating.", "Somebody has left an empty chair by the road. You decide not to sit on it.", "A snail is crossing the road with great determination. You wait."],
    item: ["It is inside a pumpkin that somebody has cut open and closed again."], bump: ["You step on a rake. It is an old joke, but it still hurts."],
  },
  isles: {
    quiet: ["A seagull offers you a fish. When you put out your hand, it changes its mind.", "A bottle floats past with a message in it. The message says: “Never mind.”", "Somebody rows past and tries to sell you the sea. You say that you will think about it.", "The water is so clear that you can see the bottom. The bottom can see you too."],
    item: ["It is tied to a small wooden float, next to somebody's lunch."], bump: ["The stone is wet, and your boots are not as good as you were told."],
  },
  knee: {
    quiet: ["A frog tells you to eat more vegetables. No: it was a man behind the frog.", "The water is so still that a dragonfly has fallen asleep on it.", "Somebody has left a sign: “You should turn back.” Under it, somebody else has written: “You should mind your own business.”", "A row of small bottles hangs from a branch. When you walk past, they all lean over to look."],
    item: ["It is hanging from a root, inside an old medicine bag."], bump: ["The plank was rotten. You find out with your knee."],
  },
  fjord: {
    quiet: ["Your footprints from this morning are still there. Next to them there are others, a little smaller, that weren't there before.", "The ice makes a long, low sound. Somebody behind you says “Bless you”. There is nobody behind you.", "A lamp is burning on a stone, with a note: “I have gone to find my other lamp.”", "The green light moves across the sky, like a curtain that somebody hasn't closed well."],
    item: ["It has been in the ice for a hundred years, and it still works."], bump: ["The ice has been waiting for somebody like you. You sit down very quickly."],
  },
  gill: {
    quiet: ["Green dust falls from the roof, very slowly. A child would call it snow. Your nose calls it something else.", "The tunnel in front of you is a little to the left of where it was a minute ago. You both pretend that nothing has happened.", "A mushroom turns off its light when you walk past, and turns it on again behind you.", "Somebody has written on a rock: “Big cave.” Under it, in red ink: “NO.”"],
    item: ["It is inside a mushroom, wrapped in a leaf, with a label: “Not a mushroom.”"], bump: ["The ground was a bit lower than you thought. So was the roof."],
  },
  steppe: {
    quiet: ["The wind goes over the grass, and for a moment the whole steppe looks like the back of a sleeping animal.", "A horse without a rider walks next to you for a while. It doesn't say why.", "You find a row of stones on the ground. They say “I WAS HERE”. Another hand has added “We know. We heard you.”", "Far away somebody is singing. The wind only brings you the bad parts."],
    item: ["It is hanging from a stick with a note: “I told him that I would come back for this.” The note is thirty years old."], bump: ["There was a hole in the grass. A rabbit looks out of it. It had told you."],
  },
  fair: {
    quiet: ["Somewhere a barrel organ plays half a tune, stops, and starts again from the beginning. It has never got to the end.", "A green lamp follows you for a while, at a polite distance. Then it finds somebody more interesting.", "A poster says “TONIGHT ONLY”. There are eleven more posters under it, and they all say the same.", "You pass a man who is guessing the weight of a cake. The cake looks worried."],
    item: ["It is hanging from a string between two tents, with a label: “If you can reach it, it's yours.” You can reach it."], bump: ["You put your foot on a rake. Four people clap."],
  },
  omek: {
    quiet: ["A staircase goes up through the trees and stops in the air. On the last step there is a frog, looking at the view.", "A parrot follows you from branch to branch. “DON'T,” it says, from time to time. It doesn't say what.", "Somebody has swept this path this morning. A single leaf comes down, and you find that you want to pick it up.", "A small stone in the grass says “STAY”. A snail is sitting on it. It is doing very well."],
    item: ["It is lying on a stone that says “TAKE ONLY ONE”. There is only one."], bump: ["The sign said “MIND THE STEP”. It was right behind the step."],
  },
  skar: {
    quiet: ["A drop of water falls. You hear a crystal grow somewhere, very slightly, with interest.", "An empty cart goes past you on the rails, by itself, at walking speed. You wait until it has gone.", "Somebody has written on the wall: “DAYS WITHOUT AN ACCIDENT: 1”. The 1 looks old.", "Three notes come up the shaft, always the same ones. You find that you have been humming the fourth."],
    item: ["It is in an old lunch box, under a sandwich. You leave the sandwich, due to its age."], bump: ["You hit your head on a low beam. As a result, you see the sign that says “LOW BEAM”."],
  },
  umber: {
    quiet: ["A lamp goes out as you walk past. You stop. It comes on again, as if it had only blinked.", "A boat goes by without anybody in it. It keeps to the left, and it slows down at the corner.", "Somebody whistles a tune in the fog. When you whistle it back, nobody whistles again for a long time.", "You put your hand in your pocket and find a clean handkerchief. You don't remember having one."],
    item: ["It is on a window sill, with a note: “For whoever is out there in this.” That must be you."], bump: ["You walk into a lamp post. You say sorry. The lamp post says nothing, which it must be used to."],
  },
  russet: {
    quiet: ["A leaf falls. You wait for it to land. It takes its time, turns over twice, and lies down like somebody going to bed.", "Two trees are talking about you in low voices. When you stop, they start to talk about the weather.", "A small bridge has a sign: “AFTER YOU.” On the other side there is another sign: “NO, AFTER YOU.”", "Somebody has bowed to you from behind a bush. You bow back. It goes on for some time."],
    item: ["It is lying in the path with a card: “To whom it may concern.” It concerns you, you decide."], bump: ["You hold a door open for somebody. It isn't a door, it's a branch, and there isn't anybody."],
  },
  harrow: {
    quiet: ["A cloud goes past at the height of your knees. You wait for it, because it was there first.", "Something small falls past you from above. It is a teaspoon. You never find out whose.", "A gull is sitting on nothing at all, about a metre from the edge. It looks surprised that you've noticed.", "The rope under your feet is humming. It takes you some time to work out that it's the same tune that you were humming."],
    item: ["It is tied to a balloon, and the balloon is tired. “IF FOUND, FINISHERS KEEPERS,” says the label, more or less."], bump: ["The wind takes your hat. You run after it. The path doesn't."],
  },
  kasumine: {
    quiet: ["A petal goes up past your nose. You watch it until it is a dot. It seems to know where it's going.", "A stone fox has a red scarf round its neck. When you look back, it is wearing it the other way round.", "Two monks go by. They bow to you, and to a tree, and, after a moment's thought, to each other.", "Somewhere above you, a very long way up, somebody sighs. A little snow falls off a branch."],
    item: ["It is on a flat stone, with a card: “Please take this, if it isn't too much trouble.” You decide that it isn't."], bump: ["You step on a stair that isn't there. The other nine hundred look the other way, out of politeness."],
  },
  ommery: {
    quiet: ["A row of tulips turns to look at you. When you turn round, they are all looking the other way, and one of them is whistling.", "A tap is dripping into a bucket. On the bucket: “IS BEING FILLED.” It has been being filled, you think, for about seven years.", "You are followed for a while by a small pink cloud of steam. At the corner it is called home by a pipe.", "A label is tied to a perfectly ordinary stone. “WAS THROWN,” it says. You look round, and walk a little faster."],
    item: ["It is in a paper bag with a label: “WAS LEFT BEHIND.” So it was. So you don't leave it behind again."], bump: ["You step on a rake. It was left there. You know by whom, you just can't prove it: it was left there by you, this morning."],
  },
  haldrun: {
    quiet: ["Somewhere above you two giants are discussing whether it's Tuesday. Small stones roll down the path. It's Monday.", "You come to a glove, lying across the path. It takes you four minutes to walk round it.", "A goat is standing on a rock where no goat could possibly stand. It looks at you as if you were the strange one.", "The wind drops, and for a moment you can hear all the ropes of all the bridges, very faint, like people turning over in bed."],
    item: ["It is inside a giant's thimble, which was being used as a bucket. “ALTHOUGH SMALL, USEFUL,” somebody has scratched on it. They may have meant you."], bump: ["You step into a giant's footprint. It's deeper than it looks. Most things here are."],
  },
  ozmerell: {
    quiet: ["A bee flies past you, in a straight line, carrying a leaf. A minute later it flies past again, with the same leaf. It looks exhausted.", "Somebody has written in the soft wall: “I WAS HERE, AND I COULDN'T STOP BEING HERE.” Below it there's a shoe.", "A drop of resin has been falling for a hundred years, and it has got as far as your shoulder. You step aside, and leave it to its work.", "You catch yourself humming. You stop. You go on for a hundred steps, saying the names of vegetables, to be on the safe side."],
    item: ["It is stuck to a wall, and it doesn't want to come off. You persuade it. It takes some time, and a spoon."], bump: ["You sit down for a moment on a warm yellow stone. It isn't a stone. It gets up, and it has a sting, and it uses it."],
  },
  ombrel: {
    quiet: ["A lamp post says good evening to you. You say good evening. It has been practising, and it was worried about the “ing”.", "A machine is feeding pigeons. There haven't been any pigeons here for sixty years. It throws the crumbs, and waits, and sweeps them up again.", "“THIS PLATE HAS BEEN LEFT BLANK ON PURPOSE,” says a plate. You think about that for longer than you'd have liked.", "In a shop window there's a sign: “BACK IN FIVE MINUTES.” The ink has gone brown."],
    item: ["It is lying on a bench, with a label: “BELONGS TO ANY PERSON WHO NEEDS IT.” You read it twice, and you can't find the catch."], bump: ["“PERSONS WHO WALK HERE DO SO AT THEIR OWN RISK,” says a very small plate at the bottom of a very deep hole."],
  },
  tarrow: {
    quiet: ["You walk past a tree which is very good on one side. On the other side it says “TREE”.", "A cow is looking at you. It has five legs. One of them has been crossed out, but not very hard.", "“Seldom do we get visitors,” says a hedge. When you turn round, it's only a hedge, and it's looking the other way.", "The wind blows, and the whole landscape moves a little, all at once, like a curtain. Nobody here seems to mind."],
    item: ["It is painted on a stone, and it's painted so well that you put out your hand. It comes off the stone, and it's heavy."], bump: ["You lean on a wall for a moment. There isn't a wall. There's a very good shadow of one."],
  },
  orrow: {
    quiet: ["Your boots are warm. It takes you a moment to notice that this is unusual.", "There's a sign: “DANGER: FALLING STARS (POSSIBLY).” Somebody has rubbed out the “POSSIBLY”, and somebody else has written it in again.", "You find yourself humming. You don't know the tune, and you know how it goes on.", "A cat is lying in the middle of the road with its feet in the air. It has the warmest place in the crater, and it knows that you know."],
    item: ["It is lying in a small hole of its own, and it's still smoking. You wait. You count to a hundred, and you pick it up with your sleeve."], bump: ["A piece of sky about as big as a pea comes down out of nowhere, and it finds you. It was very unlikely."],
  },
};
export const roadLines = (zone, kind) => [...ANY[kind], ...(OWN[zone]?.[kind] || [])];

/** Encuentros caninos. join = el perro se queda contigo y avisa de la próxima emboscada. */
export const DOGS = [
  { title: "A dog with no owner", npc: "dog_hound", text: ["A big brown dog sits in the middle of the path. It has a rope around its neck, but nobody is holding the rope.", "A big brown dog is sitting in the middle of the path as if it had been told to wait there. There is a rope round its neck, and nobody on the other end of it."],
    question: "What do you do?",
    choices: [{ text: "Hold out your hand and let it come to you.", join: true, result: "It smells your hand, thinks about it and gets up. From now on it walks two steps ahead of you." },
      { text: "Say “Go home!” in a firm voice.", prize: { shards: 1 }, result: "The dog looks at you, digs a little hole, takes out a rune shard, leaves it at your feet and goes home." }] },
  { title: "A thin jackal", npc: "dog_jackal", text: ["A thin jackal has been behind you for a while. When you stop, it stops. When you sit down, it sits down.", "A thin jackal has been keeping its distance for some time. Whenever you stop, it stops, and it finds something fascinating to look at."],
    question: "What do you do?",
    choices: [{ text: "Share your lunch with it.", join: true, result: "It eats your half as well. After that it stays close to you, with its ears up." },
      { text: "Throw a stone far away, to one side.", prize: { items: ["scroll"] }, result: "It runs after the stone, very happy, and brings you something else instead: a scroll, a little wet." }] },
  { title: "A wolf in a trap", npc: "dog_wolf", text: ["A grey wolf has one leg in a trap. It shows you its teeth, but it doesn't move.", "A grey wolf has got its leg caught in a trap. It bares its teeth as you come closer, though its heart isn't really in it."],
    question: "What do you do?",
    choices: [{ text: "Open the trap, slowly.", join: true, result: "It could bite you now. It doesn't. It walks beside you as if that had been the plan all along." },
      { text: "Look for the person who set the trap.", prize: { items: ["potion"] }, result: "You find his camp, but not him. You take a potion, go back and open the trap with a long stick. The wolf leaves without saying goodbye." }] },
];

/** Decisiones del camino. Cada opción tiene su resultado: { prize }, { hurt: true } (cuesta algo de vida), { join: true } (te acompaña un perro) o nada. */
export const CHOICES = [
  { title: "Two paths", npc: "npc_guide", text: ["The road divides for a few metres. The left path is short and dark. The right path is long and has lamps. An old guide says: “The short one is quicker, but look where you put your feet.”", "The road splits for a stretch: a short cut through the dark on the left, and the long way round, with lamps, on the right. “The short one's quicker,” says an old guide, “provided you look where you're putting your feet.”"],
    question: "Which way do you go?",
    choices: [{ text: "The short, dark path.", prize: { shards: 3 }, hurt: true, result: "You fall into a hole. At the bottom you find the purse of the last person who fell into it." },
      { text: "The long path with lamps.", result: "It takes longer, but nothing happens to you. That is what the lamps are for." }] },
  { title: "A box with a lock", prop: "gold", text: ["There is a small box on the ground. Something inside it is moving. A label says: “Do not open before you get home.”", "A small locked box is lying on the ground, and something inside it is shifting about. The label says: “On no account to be opened before you get home.”"],
    question: "What do you do with it?",
    choices: [{ text: "Open it now.", hurt: true, result: "The thing inside was angry, and now it is outside. It bites your hand and runs away." },
      { text: "Leave it where it is.", result: "You walk away. Behind you, somebody very small says “Thank you”." },
      { text: "Shake it, and listen.", prize: { items: ["scroll"] }, result: "The thing inside pushes a scroll out under the lid, so that you stop shaking it." }] },
  { title: "A wounded bandit", npc: "tomb_robber", text: ["A bandit is sitting against a rock with a bad cut on his leg. “Help me,” he says. “I won't rob you. I can't even stand up.”", "A bandit is propped against a rock, pressing his hand to a nasty cut on his leg. “Give me a hand,” he says. “I'm hardly in a position to rob you.”"],
    question: "What do you do?",
    choices: [{ text: "Clean the cut and tie it up.", prize: { items: ["potion"] }, result: "He really can't rob you, so he pays you instead, with a potion that he stole from somebody else." },
      { text: "Take his bag and go.", prize: { shards: 2 }, result: "You find two shards and a drawing of his children. The road feels longer after that." },
      { text: "Walk past without a word.", result: "He shouts something about your mother. You have heard worse." }] },
  { title: "A bridge with a hole", prop: "trap", text: ["A small wooden bridge crosses a stream. One board is missing in the middle, and the others don't look much better.", "A small wooden bridge crosses a stream. There is a board missing in the middle, and the rest look as if they were thinking of following it."],
    question: "How do you cross?",
    choices: [{ text: "Jump over the hole.", hurt: true, result: "You clear the hole. The board on the other side does not hold you." },
      { text: "Walk through the water.", prize: { shards: 2 }, result: "It is cold, but only up to your knees. Two rune shards are shining between the stones." }] },
  { title: "Cards by the road", npc: "npc_thief", text: ["A man has three cards on a box. “Find the queen,” he says. “If you win, I pay you. If you lose, my brother hits you.” His brother is very big.", "A man is moving three cards about on top of a box. “Find the queen and I pay up,” he says. “Lose, and my brother has a word with you.” The brother has clearly had a lot of words with people."],
    question: "Do you play?",
    choices: [{ text: "Play, and watch his hands.", hurt: true, result: "You watch his hands so carefully that you don't see the card in his sleeve. His brother does his job." },
      { text: "Play, and watch his brother's eyes.", prize: { shards: 3 }, result: "His brother always looks at the queen. You point at it, and the man pays you without a smile." },
      { text: "Say “No, thanks” and go on.", result: "“Clever,” says the brother. He sounds disappointed." }] },
  { title: "Somebody is crying", npc: "npc_witch", text: ["You hear a woman crying behind the rocks. The old stories say that you should never follow that sound at night.", "Somewhere behind the rocks a woman is crying. Every story you were told as a child says the same thing about following that sound at night."],
    question: "What do you do?",
    choices: [{ text: "Go and see if she needs help.", prize: { items: ["aegis"] }, result: "It is only a witch with toothache. You pull the tooth out, and she draws a shield on your hand." },
      { text: "Cover your ears and walk faster.", result: "The crying stops. “Rude,” says a voice." }] },
  { title: "A stranger's fire", prop: "fire0", text: ["A stranger is cooking over a small fire. The soup smells wonderful. The stranger has no shadow.", "A stranger is stirring a pot over a small fire. The soup smells wonderful. The fire is bright, and the stranger casts no shadow at all."],
    question: "What do you do?",
    choices: [{ text: "Sit down and accept a bowl.", hurt: true, result: "The soup is excellent. An hour later you find out what was in it." },
      { text: "Say no, but offer some of your bread.", prize: { items: ["potion"] }, result: "“Nobody has offered me anything for ninety years,” says the stranger, and gives you a small red bottle." },
      { text: "Go round the fire, very quietly.", result: "The stranger lifts a hand to say goodbye, without turning round." }] },
  { title: "Footprints", npc: "dog_hound", text: ["There are two lines of footprints. One is from a big dog. The other is from somebody who was running away from it.", "Two sets of footprints cross the road: a large dog's, and those of somebody who was plainly in a hurry to get away from it."],
    question: "Which ones do you follow?",
    choices: [{ text: "The dog's.", join: true, result: "You find a big, happy dog with half a boot in its mouth. It decides that you are its friend." },
      { text: "The person's.", prize: { shards: 3 }, result: "They end at a tree. The person is gone, but three shards fell out of a pocket on the way up." }] },
  { title: "A very old well-wisher", npc: "skelet", text: ["A skeleton is sitting by the road with its hand out. A sign around its neck says: “Please give. It has been a bad century.”", "A skeleton is sitting at the roadside with its hand out and a sign round its neck: “Please give generously. It has been a difficult century.”"],
    question: "What do you do?",
    choices: [{ text: "Shake its hand.", prize: { items: ["scroll"] }, result: "The hand comes off, with a scroll in it. The skeleton says you can keep both, but you only take the scroll." },
      { text: "Say you have nothing.", result: "“Me neither,” says the skeleton, and moves over in case you want to sit down." }] },
  { title: "The bell", prop: "lantern", text: ["A small bell hangs from a post. A sign says: “Ring for help.” Somebody has added: “Don't.”", "A small bell is hanging from a post. The sign says: “Ring for assistance.” Underneath, in a different hand and in some haste: “Don't.”"],
    question: "Do you ring it?",
    choices: [{ text: "Ring it.", hurt: true, result: "Something comes. It is not help. You get away, but not quickly enough." },
      { text: "Take the bell out and ring nothing.", prize: { shards: 2 }, result: "There are two shards inside the bell. That is why it sounded so strange." },
      { text: "Leave it alone.", result: "You follow the advice of a stranger with terrible handwriting. It was good advice." }] },
];
