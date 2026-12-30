// Historias escritas a mano. Para añadir un capítulo basta con otro objeto en CHAPTERS.
//   nodes: { id: { text, npc?, prop?, theme?, question?, choices } }  o  { text, end: true, item? }
//   choices: { text, to, ok?, result?, item? }   ok: true/false cuenta como comprensión; sin ok es una decisión libre
//   glossary: palabra o expresión tal como sale en el texto → significado
export const CHAPTERS = [
  {
    id: "ch1", title: "The Gate Beneath the Library", level: "B2-C1", theme: "town", boon: "insight",
    intro: "Five readers went down to the cellar of the old library. All five came back, and none of them can finish a sentence.",
    start: "contract",
    nodes: {
      contract: {
        npc: "npc_clerk",
        text: `The Guild office smells of wet coats and cold soup. It is ten to four in the morning, and the clerk, a small woman called Marlow, pushes a sheet of paper across the desk without looking up.

“A gate has opened under the library,” she says. “Five readers have been down there since Monday. They're unharmed, more or less. They just can't get to the end of a sentence. You're the only hunter who answered the bell.”

You read the contract. “The hunter shall be entitled to a third of whatever is recovered, unless the gate closes before sunrise, in which case the Guild shall owe the hunter nothing. A lantern will be provided on the understanding that it is returned; should it be lost, its value will be deducted from the fee.”

Marlow finally looks at you. “Standard terms,” she says, a little too quickly.`,
        question: "What is the catch in the contract?",
        choices: [
          { text: "If the gate closes too early, I will have worked for free.", ok: true, to: "choice", result: "“Unless the gate closes before sunrise…” You tap the line with your finger. Marlow sighs. “Most people don't read that far,” she admits, and slides a rune shield across the desk to make up for it.", item: "aegis" },
          { text: "I have to pay for the lantern before I go in.", ok: false, to: "choice", result: "Not quite. The lantern is provided; you would only pay if you lost it. The real catch is “unless the gate closes before sunrise”: then the Guild owes you nothing. Marlow is careful not to mention it." },
          { text: "The Guild keeps everything I find down there.", ok: false, to: "choice", result: "No, you are “entitled to a third” of it. The catch is the word “unless”: if the gate closes before sunrise, you get nothing at all. Marlow is careful not to mention it." },
        ],
      },
      choice: {
        npc: "npc_guide",
        text: `Outside, a woman with a scarf over her face is waiting by the library steps. Her name is Sonja, and she has been watching the building all night.

“You've got two options,” she says. “One of the readers is sitting in the porter's lodge, a professor. He hasn't slept, and he won't stop writing on the walls. He might tell you something useful. Then again, he might not tell you anything, given the state he's in.”

She nods towards a narrow door behind the bins. “Or you can save half an hour and take the service stairs. They haven't been used for years. I wouldn't, but nobody's paying me to be brave.”

The clock on the tower says five past four.`,
        choices: [
          { text: "Talk to the professor first.", to: "professor" },
          { text: "Take the service stairs and save time.", to: "stairs" },
        ],
      },
      professor: {
        npc: "npc_scholar",
        text: `The professor is sitting on an upturned bucket with a stub of charcoal in one hand. The walls are covered in beginnings: *If only I had. The reason why. What I meant was.*

“It asked me such a polite…” the professor says, and stops. “I should never have…” Another stop. The effort is painful to watch. In the end the professor gives up on talking and writes on the back of a library card instead. Slowly, with a shaking hand, the words come out whole.

“It feeds on what we leave out. Every time I trailed off, it grew a little. By the time I noticed, it was wearing my unfinished sentences like a coat. Don't bother with weapons. Whatever it asks you, answer it properly, and get to the full stop.”

The professor presses the card into your hand and closes both eyes.`,
        question: "According to the professor, what makes the creature stronger?",
        choices: [
          { text: "People being rude to it.", ok: false, to: "doors", result: "The creature was the polite one. What feeds it is “what we leave out”: every time the professor trailed off, that is, stopped before the end, it grew." },
          { text: "Sentences that people do not finish.", ok: true, to: "doors", result: "To trail off is to stop before you get to the point, and the creature lives on what is missing. You put the card in your pocket, next to a hint scroll the professor insists on giving you.", item: "scroll" },
          { text: "Hunters attacking it with weapons.", ok: false, to: "doors", result: "The card says weapons are not worth the trouble, not that they feed it. It grows when people trail off, that is, when they stop before the end of a sentence." },
        ],
      },
      stairs: {
        prop: "door",
        text: `The service stairs go down in a tight spiral. The lantern shows you three steps at a time and no more. At the first landing somebody has scratched a message into the plaster, in small, neat letters:

“To whoever comes after me. The steps had been repaired by the time I came down, all but the last two. I would have broken my neck had I not been counting. There are thirty-one. Do not trust the handrail either: it was put there for show.”

Below it, in a different hand, somebody has added: “He's right about the handrail.”

You look down. The spiral disappears into the dark, and a smell of ink rises to meet you.`,
        question: "How do you go down safely?",
        choices: [
          { text: "Hold on to the handrail all the way.", ok: false, to: "doors", result: "The handrail comes off in your hand on the ninth step: it was “for show”. You also remember too late that every step had been repaired “all but the last two”, and you land on your knees at the bottom." },
          { text: "Step only on the first two; the others were never repaired.", ok: false, to: "doors", result: "It is the other way round. “All but the last two” means every step was repaired except those two. You find out at step thirty, with a crash that the whole cellar must have heard." },
          { text: "Count the steps and jump over the last two.", ok: true, to: "doors", result: "“All but the last two” means all except those two. You count to twenty-nine, jump, and land softly. On the floor, just where a careless hunter would have fallen, lies a health potion that somebody dropped.", item: "potion" },
        ],
      },
      doors: {
        theme: "crypt", prop: "door",
        text: `The cellar is larger than the library above it, which cannot be right. Shelves run off in every direction. In the middle there is a desk, and on the desk a letter from the last librarian to whoever took over the job.

“You will soon find out that this room rearranges itself. Should you ever need to leave the main hall in a hurry, take the door nobody praises. The ones that visitors rave about are baited. I lost two assistants before I worked out who was writing the reviews.”

There are three doors, and next to each one hangs a small brass plaque:

*Left:* “A delightful surprise from start to finish!”
*Middle:* “Cold, cramped and badly lit.”
*Right:* “I couldn't recommend it more highly.”

Behind you, one of the shelves moves a little closer.`,
        question: "Which door do you take?",
        choices: [
          { text: "The left one.", ok: false, to: "cat", result: "“A delightful surprise” is praise, and praise is the bait. The room behind the door has teeth. You get out with a torn sleeve and take the middle door, cold and cramped as promised." },
          { text: "The middle one.", ok: true, to: "cat", result: "Nobody praises a door that is “cold, cramped and badly lit”, which is exactly why it is safe. It leads to a passage so narrow that the shelves cannot follow you." },
          { text: "The right one.", ok: false, to: "cat", result: "Careful: “I couldn't recommend it more highly” sounds negative, but it is the strongest praise there is. The door is baited. You escape through the middle one with a torn sleeve and a new respect for reviews." },
        ],
      },
      cat: {
        theme: "crypt", npc: "npc_cat",
        text: `The passage ends in a round room. A black cat is sitting on a pile of enormous books as if it owned them.

“You're later than I expected,” it says. “I'll see you to the archive, provided you carry something for me. It isn't heavy. I never said it was harmless.”

It pushes a small sealed envelope towards you with one paw.

“What's in it?” you ask.

“Somebody's last word,” says the cat. “They were about to say it when they were interrupted. I've been keeping it warm. You're under no obligation, of course. I can point you in the right direction either way. I'd just think less of you.”`,
        choices: [
          { text: "Take the envelope.", to: "archive", result: "The envelope is as light as a breath. “Don't open it,” says the cat. “You'll know when.” It drops an amulet at your feet, the way other cats leave a mouse.", item: "amulet" },
          { text: "Politely refuse.", to: "archive", result: "“Suit yourself,” says the cat, which is what people say when they think you are making a mistake. It points at the left-hand corridor with its tail and goes back to sleep." },
        ],
      },
      archive: {
        theme: "vault", prop: "ui_read",
        text: `The archive is quiet in the way a courtroom is quiet. On a stand in the middle lies a diary, open at the last page that was written on.

“They will say I was a cruel judge. I was merely an efficient one. For thirty years I sentenced people for what they might have done, and I never let them go on for too long. Why listen to the end when one can guess it?

“Only one case was never closed, and that is my own. The verdict was written, sealed and torn in two, for I made sure of it. If anyone were ever to read it out to me, I would be bound by law to hear every word of it. I have faced fire and steel, and slept well afterwards. That is the one thing I could not bear.

“Hadnot, Lord Justice of Vell.”

One half of a torn page is tucked into the back cover. You take it.`,
        question: "What is Lord Hadnot really afraid of?",
        choices: [
          { text: "Being attacked with fire or steel.", ok: false, to: "hadnot", result: "He “slept well” after facing those. What he “could not bear” is having his own verdict read out and being bound, that is, legally forced, to listen to the end." },
          { text: "Having to listen to his own verdict until the end.", ok: true, to: "hadnot", result: "The judge who never let anyone finish would have to hear every word. That is not a weakness a sword can find, but you have just found it." },
          { text: "People finding out that he was cruel.", ok: false, to: "hadnot", result: "He expects that: “They will say I was a cruel judge.” What he “could not bear” is listening to his own verdict, every word of it, without being able to interrupt." },
        ],
      },
      hadnot: {
        theme: "crypt", npc: "boss_asmodeus",
        text: `The last corridor opens onto a hall with a judge's bench at the far end. The thing behind it is twice your height. From its shoulders hang thousands of scraps of paper, and on each one there is a sentence without an end. They whisper as it breathes in.

“Another visitor,” says Lord Hadnot. His voice is warm and patient, the voice of a man who has all night. “I do love a conversation. You seem reasonable, so let me ask you something. Had you been in my place, with a hundred cases a day and not enough hours, what would you have done?”

The scraps of paper stop moving. They are listening. You can feel your answer beginning to come apart before you have even opened your mouth.`,
        question: "What do you answer?",
        choices: [
          { text: "“If I would have been in your place, I had listened to them.”", ok: false, to: "verdict", result: "The sentence has an end, but it is bent, and the thing bends with it and laughs. It should be: “If I had been in your place, I would have listened to them.” You say it again, properly, and the laughter stops." },
          { text: "“Well, if I had been in your place, I would have… I mean…”", ok: false, to: "verdict", result: "You trail off, and a new scrap of paper appears on his shoulder. That is how he grows: he feeds on unfinished sentences. You take a breath and start again: “I would have listened before I judged.”" },
          { text: "“Had I been in your place, I would have listened before I judged.”", ok: true, to: "verdict", result: "Full stop. The words land like a hammer. Thousands of scraps flutter to the floor, and for the first time in a century Lord Hadnot does not know what to say." },
        ],
      },
      verdict: {
        theme: "crypt", npc: "boss_asmodeus",
        text: `“You've read my diary,” he says quietly.

You take out the torn page. The other half is nailed to the bench, right under his hand. You read his half aloud first, in the clearest voice you can manage:

“The court finds that the accused did not lie, did not steal, and took no pleasure in the suffering of others. It finds, however, that in thirty years he did not once allow a prisoner to finish speaking, and that many who were innocent would have been able to prove it, had they been given one more minute. For this reason, the accused is hereby found guilty…”

Your half of the page holds the end of the sentence, but the ink has run, and three different endings seem to float above the paper. You will have to choose the one that fits.`,
        question: "How does the verdict end?",
        choices: [
          { text: "“…of having enjoyed the pain of his prisoners.”", ok: false, to: "dawn", result: "The verdict says the opposite: he “took no pleasure in the suffering of others”. The hall shakes, and you correct yourself just in time: he is guilty of never having let anyone finish." },
          { text: "“…of never having let anyone reach the end of a sentence.”", ok: true, to: "dawn", result: "He tries to interrupt you. He cannot. You read it to the very last word, and the coat of paper falls from his shoulders like snow from a roof." },
          { text: "“…of having taken money from innocent people.”", ok: false, to: "dawn", result: "It says he “did not steal”. The hall shakes, and you correct yourself just in time: he is guilty of never having let anyone finish." },
        ],
      },
      dawn: {
        theme: "crypt", prop: "gate",
        text: `Lord Hadnot is gone, or at least he has gone deeper. Somewhere above you, five people are finishing the sentences they started on Monday, all at once.

You run. When you reach the gate, it is already shrinking: it is the size of a door, then of a window. On the other side you can see the library cellar and, through a grating, a piece of night sky. The clock on the tower strikes a quarter to six. In December the sun does not rise over Vell until after eight.

Sonja is on the other side, holding out a hand. “Come on! What are you waiting for? It'll have closed in a minute!”

You look at the Guild's lantern in your hand. It is made of iron, and it is just about as wide as the gap.`,
        question: "The gate is closing long before sunrise. What do you do?",
        choices: [
          { text: "Jump through and let the gate close behind you.", to: "endPoor" },
          { text: "Climb through and wedge the gate open with the lantern until sunrise.", to: "endRich" },
        ],
      },
      endPoor: {
        npc: "npc_clerk", end: true,
        text: `You land on the cellar floor, and the gate shuts behind you with a sound like a closing book.

“Wonderful work,” says Marlow half an hour later, stamping your report. “The city is grateful. As for the fee, the gate closed at ten to six, I'm afraid. *Unless the gate closes before sunrise*, remember?” She has the decency to look embarrassed.

On your way out you pass the professor, who is talking to a porter, a guard and a very patient donkey, one complete sentence after another. The professor stops when you go by. “If it hadn't been for you,” says the professor, and smiles, “I would never have finished this one.”

It is not money. It is something, though. And in the crypt below, someone is already learning to be angry again.`,
      },
      endRich: {
        npc: "npc_clerk", end: true, item: "potion",
        text: `The iron groans, but it holds. You and Sonja sit on the cellar floor, sharing a piece of honey cake, and watch a gap the size of a letter box until the first grey light comes through the grating. At twelve minutes past eight you pull the lantern out. The gate shuts with a sound like a closing book.

Marlow reads your report twice. Then she reads the contract twice. “After sunrise,” she says at last. “And the lantern has been returned.” For the first time, she smiles. “You'd be surprised how few people read the whole thing.”

On your way out you pass the professor, who is telling a very patient donkey the whole story from beginning to end. In your pocket there is a third of everything that was found. And in the crypt below, someone is already learning to be angry again.`,
      },
    },
    glossary: {
      "clerk": "empleada, oficinista", "unharmed": "ileso", "shall be entitled to": "tendrá derecho a", "in which case": "en cuyo caso", "on the understanding that": "a condición de que",
      "should it be lost": "si se perdiera", "deducted from": "descontado de", "porter's lodge": "portería, conserjería", "Then again": "aunque, por otra parte", "given the state": "dado el estado",
      "upturned bucket": "cubo dado la vuelta", "stub of charcoal": "trozo de carboncillo gastado", "gives up on": "desiste de", "trailed off": "dejar la frase a medias, apagarse", "Don't bother with": "no te molestes con",
      "full stop": "punto final", "landing": "rellano", "scratched": "arañado, grabado", "plaster": "yeso", "all but": "todos menos", "handrail": "pasamanos", "for show": "de adorno, para aparentar",
      "took over": "relevar, hacerse cargo de", "in a hurry": "con prisa", "rave about": "hablar maravillas de", "baited": "con cebo, con trampa", "worked out": "averiguar, deducir", "plaque": "placa", "cramped": "estrecho, agobiante",
      "I'll see you to": "te acompañaré hasta", "provided": "siempre que, con tal de que", "harmless": "inofensivo", "sealed": "sellado, cerrado", "under no obligation": "sin ninguna obligación", "either way": "de todas formas",
      "courtroom": "sala de juicios", "merely": "simplemente", "sentenced": "condenar, sentenciar", "verdict": "veredicto", "torn in two": "partido en dos", "be bound by law": "estar obligado por ley", "bear": "soportar", "tucked into": "metido en",
      "bench": "estrado, banco", "scraps of paper": "trozos de papel", "come apart": "deshacerse", "aloud": "en voz alta", "accused": "acusado", "hereby": "por la presente", "the ink has run": "la tinta se ha corrido", "fits": "encajar",
      "shrinking": "encoger", "grating": "rejilla", "It'll have closed": "se habrá cerrado", "stamping": "sellar", "decency": "decencia", "If it hadn't been for you": "si no hubiera sido por ti", "groans": "gemir, crujir", "letter box": "buzón",
    },
  },
];

// Ingredientes de las misiones generadas: se combinan al azar para que no se repitan.
export const SEEDS = {
  place: ["a lighthouse that shines inwards", "a night caravan that never stops", "a frozen harbour", "a market where people sell memories", "an abandoned observatory", "an inn with one floor too many", "a salt mine under a cathedral", "a village that moves every winter",
    "a courthouse for ghosts", "a flooded theatre", "a border post between two worlds", "a greenhouse where nothing should grow", "a stone tower that a gate has swallowed", "a monastery of silent translators"],
  problem: ["someone has been replaced and nobody noticed", "a map contradicts the place itself", "a witness is telling the truth but nobody believes it", "a debt has to be paid before midnight", "a letter arrives a hundred years late", "two people claim to be the same person",
    "a guard refuses to leave a door that leads nowhere", "every clock shows a different hour", "a treaty has a missing clause", "a hunter's report does not match the body", "the monster wants to hire you", "an inheritance nobody wants"],
  tone: ["dry humour", "slow suspense", "melancholic", "fast and tense", "eerie and quiet", "ironic, like a badly run guild"],
  source: ["a contract", "a diary", "a set of instructions", "an official notice", "a letter with a hidden meaning", "a witness statement", "a bad review", "a will"],
};
export const NPCS = ["npc_clerk", "npc_guide", "npc_scholar", "npc_noble", "npc_witch", "npc_monk", "npc_thief", "npc_cat", "skelet", "vampire", "phantom", "reaper", "goblin", "drowned_soul", "ushabti", "tengu_conjurer", "crystal_guardian", "shadow"];
export const THEMES = ["crypt", "desert", "vault", "deep", "forge", "library", "wild", "town"];
