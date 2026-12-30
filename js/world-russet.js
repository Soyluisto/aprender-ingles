// Zona 12: The Court of Russet Courtesies (sin DOM). El formato está explicado en world-data.js.
// Un texto puede ser una frase o dos versiones: [fácil (A1-B1), completa (B2-C2)]. Las opciones escritas de las charlas también: { easy, full }.

const PICKER = {
  name: "Dame Quince, apple picker", sprite: "npc_quince",
  persona: "An old fairy who works in the Orchard of Second Helpings. She kindly offers apples to everybody; whoever accepts one must pick apples for a year. She isn't cruel: it is the law. She respects a polite refusal, is a bit bored and likes to talk. Lady Medlar makes deals with words that have two meanings and always takes the worse one. Here only the exact words count, not the intention. Lady Medlar's one weakness: she can't resist a game of cards. She answers exactly what she is asked. If the player accepts an apple by mistake, she asks 'Is that a yes, dear?' and gives another chance.",
};
const FERRY = {
  name: "The ferrywoman without a name", sprite: "npc_ferry",
  persona: "She takes people across Turncoat Ford, a river that changes direction. Somebody has stolen her name, so nobody can call her and she can't say it. The word has disappeared from the whole forest, leaving a hole in sentences: before dinner people say a hole; the Queen is called Your hole; a good dancer is full of hole. Small roots grow from her feet, as if she had broken a promise, but she never promised anything. She is gentle, patient and frightened. She answers exactly what she is asked. She never says the word grace, because she can't.",
};
const NINEPENCE_TALK = {
  name: "Ninepence the Word-Broker", sprite: "boss_ninepence",
  persona: "A fat goblin who buys, lends and sells second-hand words at Halfpenny Market and keeps them in glass jars. He has the ferrywoman's name in a jar labelled ON LOAN. He only gives it to somebody who can name it: it is Grace, which the player works out from sentences with holes. For a good question he tells that a customer borrowed it for one day to sign a promise and brought it back a bit dirty. He doesn't know who it was: a man with a broom, whose face he never looked at. He loves double meanings, hates losing and never says the word grace.",
};
const BODGER = {
  name: "Tansel, chairmender's apprentice", sprite: "npc_tansel",
  persona: "The apprentice of the chairmender. The chairs of the court are alive and bad-tempered, and they bite. On the night of the storm there was one chair in the workshop from dusk to dawn, with a broken leg: the chair of Sir Thistledown. The note for the repair says so. Tansel remembers it because it growled all night. Nobody sat in it. Tansel doesn't know that this is important. Cheerful, with a bandaged hand, and speaks about chairs as if they were horses. Tansel answers exactly what he is asked.",
};
const MEDLAR = { name: "Lady Medlar", sprite: "npc_medlar" };
const NESSA = { name: "Sir Thistledown, or so he says", sprite: "npc_nessa" };

// ---------------------------------------------------------------- semijefes y boss
export const PIKE = { name: "Dame Hawthorn Pike", sprite: "boss_pike", trait: "armoured" };
export const NINEPENCE = { name: "Ninepence the Word-Broker", sprite: "boss_ninepence", trait: "tough" };
const EVERARD = {
  name: "Hollin Everard", sprite: "boss_everard", hp: 475, atk: 32,
  phases: [{ at: 1, shell: 0.55 }, { at: 0.67, flood: 0.08, text: "“You have my word,” he says, and he smiles. The ground opens, and roots come up everywhere to hold the person who has believed him.", dry: "“You have my word,” he says, and he smiles. The roots come up. You don't answer yes, and you don't answer no: you say “How kind of you to say so.” The roots stop, confused, and go down again." }, { at: 0.34 }],
  floodText: "Roots come out of the ground", stunText: "“Clause nine,” reads Nessa Fairlight in a clear voice. He has to stop and listen: it is the law. It is a long clause.",
  rage: { at: 0.34, topics: [], text: "The last brown leaf falls off his coat. Under it he is green, all of him, green and shining and full of thorns, in a forest where nothing has been green for three hundred years." },
  finishers: ["an exact promise (I will…)", "a polite refusal (I'd rather not)", "a word with two meanings"],
  mood: { grace: { share: { hp: 0.9 }, whole: { atk: 0.9 } } },
};

const FOES = {
  pixie: ["Spiteful Pixie", "spiteful_pixie", "fierce"], leshy: ["Leshy", "leshy", "tough"], thorn: ["Thorn Knight", "thorn_knight", "armoured"], catsith: ["Cat-Sith", "cat_sith", "leech"],
  usurer: ["Hobgoblin Usurer", "hobgoblin_usurer"], dryad: ["Withered Dryad", "withered_dryad", "leech"], faun: ["Faun Duelist", "faun_duelist", "fierce"], washer: ["Washer at the Ford", "ford_washer"],
  changeling: ["Changeling", "changeling"], vine: ["Vine Stalker", "vine_stalker", "tough"],
};
const { pixie, leshy, thorn, catsith, usurer, dryad, faun, washer, changeling, vine } = FOES;

export const RUSSET = {
  name: "The Court of Russet Courtesies", dungeon: "deep", level: 16, map: "img/world-russet.png", theme: "wild", start: "wicket_gate",
  intro: "A forest where it is always autumn. Long ago it was lent to a court of fairies “until the last leaf falls”. Here your word is the law: if you break a promise, you grow roots, and in the end you are a tree. But somebody is breaking promises, and other people are paying for it.",
  points: {
    wicket_gate: { name: "The Wicket of Last Courtesies", icon: "ui_home", x: 50, y: 88.5, text: "A small gate that opens if you say good morning. If you say it badly, it opens slowly, and it sighs. An old man is sweeping the leaves." },
    turncoat_ford: { name: "Turncoat Ford", icon: "well", x: 21, y: 83.5, daily: true, foes: [washer], text: "Seven stones across a river that changes direction whenever it likes. It would like you to know that it isn't personal." },
    second_orchard: { name: "The Orchard of Second Helpings", icon: "ui_mistakes", x: 79.5, y: 83, daily: true, foes: [leshy, catsith], text: "Red apples, green trees. Everybody here is very generous. Nobody who works here remembers when their year ends." },
    rooted_avenue: { name: "The Avenue of the Rooted", icon: "ui_mistakes", x: 50, y: 67.5, daily: true, foes: [leshy, vine], text: "A wide path between trees that used to be people. They said “I promise” and then they didn't. Some of them still talk." },
    halfpenny_market: { name: "Halfpenny Market", icon: "gold", x: 19, y: 62, daily: true, foes: [usurer], text: "A goblin market under the roots of a dead tree. They sell second-hand words, nearly new.",
      later: [["grace", "share", "A goblin market under the roots of a dead tree. There is a new sign: “WE NO LONGER LEND NAMES.” The word NAMES is on loan."]] },
    moth_wardrobe: { name: "The Moth Wardrobe", icon: "door", x: 82, y: 59, daily: true, foes: [dryad], text: "The wardrobe of the court, as big as a house. The moths make the clothes. What they do afterwards is their own business." },
    card_pavilion: { name: "The Pavilion of Idle Hands", icon: "ui_talk", x: 80.5, y: 40, daily: true, foes: [faun], text: "A red tent where the nobles play cards and take offence. They are very good at both." },
    russet_hall: { name: "The Russet Hall", icon: "ui_talk", x: 50, y: 22, daily: true, foes: [pixie, changeling], text: "A throne room made of living roots. There are twelve chairs, and somebody is always counting them.",
      later: [["hand", "cards", "A throne room made of living roots. Lady Medlar waves at you with five cards."], ["hand", "help", "A throne room made of living roots. The silver is very clean. You cleaned it."]] },
    bramble_lodge: { name: "Bramble Lodge", icon: "gate_forge", x: 19, y: 40, daily: true, foes: [thorn], text: "The house of the thorn knights. They write everything down, and they fight about the spelling." },
    chairmenders_hollow: { name: "The Chairmender's Hollow", icon: "ui_mistakes", x: 50, y: 44, daily: true, foes: [faun, changeling], text: "An open-air workshop where they repair the chairs of the court. A sign says: “PLEASE DO NOT FEED.”" },
    mirror_tarn: { name: "The Tarn of Plain Answers", icon: "well", x: 18.8, y: 16.5, daily: true, foes: [washer], text: "A small, still lake. The laws of the court are cut into the stones around it, so that nobody can say that they didn't know." },
    leafmould_deeps: { name: "The Leafmould Deeps", icon: "trap", over: "shrine", x: 81.5, y: 17, lair: true, text: "A deep hole where the leaves of three hundred autumns lie. Something keeps it very tidy.",
      later: [["last", "winter", "A deep hole, white with snow. It is the first snow for three hundred years, and a child is sliding on it with a tray."], ["last", "deal", "A deep hole full of leaves. In the middle, behind a small fence, there is a green tree with a sign: “DO NOT CUT. WE PROMISED.”"]] },
  },
  // Caminos: [de, a, puntos pequeños entre medias, trazado en píxeles del mapa de 384x512].
  roads: [
    ["wicket_gate", "turncoat_ford", 1, [[136, 448]]], ["wicket_gate", "second_orchard", 1, [[248, 446]]], ["wicket_gate", "rooted_avenue", 1], ["turncoat_ford", "halfpenny_market", 1, [[66, 366]]], ["second_orchard", "moth_wardrobe", 1, [[306, 352]]],
    ["rooted_avenue", "halfpenny_market", 1, [[134, 336]]], ["rooted_avenue", "moth_wardrobe", 1, [[252, 336]]], ["rooted_avenue", "chairmenders_hollow", 1], ["halfpenny_market", "bramble_lodge", 0], ["moth_wardrobe", "card_pavilion", 0],
    ["chairmenders_hollow", "bramble_lodge", 1], ["chairmenders_hollow", "card_pavilion", 1], ["chairmenders_hollow", "russet_hall", 0], ["bramble_lodge", "mirror_tarn", 0], ["mirror_tarn", "russet_hall", 1, [[130, 128]]], ["card_pavilion", "leafmould_deeps", 0],
  ],
  quests: ["m12_1", "m12_2", "m12_3", "m12_4", "m12_5"],
  elites: [
    { ...PIKE, at: "bramble_lodge", text: "“You are standing on my wood,” says a tall lady in armour made of thorns. “I shall have to ask you to leave it, or to defend it.” She lowers her lance. It is a real question: she will wait for your answer as long as necessary. You can apologise and walk on, or you can give her what she is hoping for." },
    { ...NINEPENCE, at: "halfpenny_market", text: "A very fat goblin is counting his jars. In one of them a small voice is saying the same word again and again. “Not for sale,” says Ninepence. “Unless you'd like to leave something? You've got a nice voice yourself.” He has already opened an empty jar. You can say no, thank you, and mean it. Or you can break some glass." },
  ],
  lair: { at: "leafmould_deeps", after: "m12_4", foe: EVERARD, power: 1.34, go: "Go down into the Leafmould Deeps",
    pending: "Promises aren't safe in this forest because of the one who lives in",
    text: "The leaves are up to your knees, and they lie in perfect lines. An old man with a broom is standing in the middle. He is the man from the gate, who always says good luck. “You have remembered me,” he says. “How unusual.”",
    warning: "This fight is much harder than anything else in the forest, and almost nobody wins the first time. If you fall, you wake up in Vell.",
    prep: {
      oath: { effect: "shell", at: "mirror_tarn", yes: "You know the words of the last deal. If he swears with them, he has to use his own name, and nobody else can pay for him.", no: "Every blow falls on somebody whose name he has borrowed. At the Tarn of Plain Answers you could learn how to make him use his own.", again: "Read the law again", text: "The stones round the lake are wet, and the letters shine. You look for the law about borrowed names.", won: "“In my own name, and in no other.” You say it to the water, and the water doesn't move. It is true.", lost: "You read it aloud, a little wrong. For ten minutes you owe a duck a favour." },
      trees: { effect: "flood", at: "rooted_avenue", yes: "The trees have taught you how to answer a promise without saying yes or no.", no: "When he gives his word, roots come up. In the Avenue of the Rooted they know a lot about that, unfortunately.", again: "Ask the trees again", text: "“Back again?” says the oldest tree. “We aren't going anywhere. Shall we go through it once more?”", won: "“How kind of you to say so.” It isn't a yes, and it isn't a no. The trees clap, which takes some time.", lost: "You say “Yes, please.” It takes four trees and a goat to get your foot out." },
      guest: { effect: "stun", when: ["guest", "cover"], yes: "Nessa Fairlight has come with you, with her copy of the contract. When he gets angry she'll read clause nine aloud, and he will lose a blow, because he has to listen.", no: "Nobody has a copy of the contract. The person who had one is sitting in a room without a handle." },
      grace: { when: ["grace", "share"], yes: "Pip, who has a name now, has taken the goblin's list, and everybody has called back the name they lent. He has fewer names to hide behind, so he is weaker.", no: "Grace has her whole name again, and she has given you some of the river: every blow hurts less." },
    },
    end: { save: "last", npc: { name: "Hollin Everard", sprite: "boss_everard" },
      text: [`He sits down in the leaves. Without the brown coat he is a holly tree, more or less, with red berries and an old, tired face.

“They lent us the forest until the last leaf falls,” he says. “Then winter must come. A nice deal. But do you know what a court does in winter? It decorates. Every winter they cut down everything that was green, to make the hall pretty. My mother. My brothers. ‘Just a little branch,’ they said.

“So I put on brown leaves, and I took a broom. Nobody looks at the man who sweeps. And I promised, and promised, with other people's names, so that winter never came. I said that I would give everything back when my last leaf fell.”

He almost smiles. “I'm a holly,” he says. “They don't.”

He swears it now, in his own name: he will do what you say.`,
      `He sits down heavily among the leaves. Without his brown coat he is a holly tree, or almost, with red berries, thorns and a very tired old face. Holly is a tree that stays green all winter.

“This forest was lent to the fairies until the last leaf fell,” he says, “and after that winter was supposed to come. It was all fair and legal. But have you ever seen what a fairy court does in winter? It decorates. Every year they came and cut everything that was still green, to make their hall look nice. My mother died that way, and so did my brothers. ‘We will just take a small branch,’ they used to say.

“So I dressed in brown and I picked up a broom. Nobody is as invisible as the man who sweeps. Then I made promises everywhere, using other people's names and never my own, so that winter would never come. I said that I would fix it all on the day when my last leaf fell.”

He almost smiles. “I am a holly,” he says. “We never lose our leaves.”

Then he swears, in his own name and no other, that he will do whatever you decide.`,
          `He sits down heavily among the leaves. With the coat gone he's a holly tree, or near enough, with berries, and thorns, and a very tired old face.

“The forest was lent to them till the last leaf fell,” he says, “after which there was to be winter. All fair and above board. Only have you ever seen what a court gets up to in the winter? It decorates. Every year they'd come round and cut whatever was still green, to brighten up the hall. My mother went that way. My brothers. ‘We'll just take a sprig,’ they used to say.

“So I got myself up in brown, and I picked up a broom. There's no one so invisible as the man who sweeps. And I gave my word, right, left and centre, in any name but mine, so that winter should never come. I'd put it all right, I said, the day my last leaf fell.”

There's the ghost of a smile. “I'm a holly,” he says. “We're evergreen.”

And then he swears, in his own name and no other, to abide by whatever you decide.`],
      question: "What do you ask of him?",
      choices: [
        { id: "winter", text: "“Let the winter come.”", result: "One leaf falls, and then all of them. In a minute the forest is bare, and then it is white. In the avenue people are rubbing their arms and asking what year it is. The fairies put on their coats, and leave, very politely, two by two. It is spring in eleven weeks. A holly tree stands at the gate, and on it there is a note in everybody's handwriting: “NOT EVEN A LITTLE BRANCH.”", gift: { shards: 10, items: ["amulet"] } },
        { id: "deal", text: "“Give back the names, and they'll never cut you again.”", result: "It takes a week to write, because this time everybody reads it. He gives back four hundred and six names. The trees in the avenue get up and go home. It is still autumn here, and perhaps it always will be. But at the party in the hall there are paper decorations, and the Queen herself has cut them out. They are terrible.", gift: { shards: 17 } },
      ] },
  },
};

export const RUSSET_QUESTS = {
  m12_1: {
    code: "M12-1", bestAt: 5, title: "Give the Lady a Hand", kind: "A bad deal", minutes: 14,
    about: "A young man has promised a fairy lady “a hand”. She has a knife. Read the deal again.",
    intro: [`Hunter,

There is a forest where it is always autumn, and where fairies live. They are extremely polite. That is the dangerous part.

In that forest a promise is the law. If you break one, roots grow out of your feet. And what counts isn't what you wanted to say. It is what you said.

Tam Orrell makes barrels. He met a fairy, Lady Medlar, who helped him with something. She asked for a small thing in return, and he signed. Tonight, before the ball, he must give the lady a hand.

He thought that it was a nice way of speaking. Then he saw her with a knife.

Go with him. Read the paper slowly. A word can mean more than one thing, and you only have to find the right one.`,
      `Hunter,

Not far from here there is a forest where it is always autumn, and it is full of fairies. They have beautiful manners, and it is exactly the manners that you should be careful with.

In that forest a promise is a law of nature. If you break one, roots grow from your feet, and in the end you become a tree. I mean that exactly. Also, it doesn't matter what you meant. Only the words that you said are important.

A young barrel maker called Tam Orrell accepted a favour from a fairy called Lady Medlar. She asked for very little in return, so he signed a contract. He promised that tonight, before the dance begins, he will give the lady a hand.

He thought that it only meant “help”, until he saw her sharpening the cake knife.

Go with him and read what he signed very carefully, as if you were new to the language. Most words have more than one meaning, and you only need one good one.`,
          `Hunter,

There's a forest not far from here where it's permanently autumn, and it's full of fairies. They have the most beautiful manners. It's the manners you need to look out for.

A promise there isn't a matter of honour, it's more like gravity. Break one, and you put down roots, and I'm not being poetical. And it makes no difference what you meant. All that matters is what you said.

A young cooper named Tam Orrell accepted a favour from a certain Lady Medlar. She wanted next to nothing in return, so he signed. He's undertaken that tonight, before the ball begins, he'll give the lady a hand.

He took it for a figure of speech, until he saw her sharpening the cake knife.

Go along with him, and read what he signed as if you'd never seen the language before. Most words have more than one meaning, and you only need one good one.`],
    steps: [
      { type: "read", at: "wicket_gate", title: "What Tam signed", npc: { name: "Tam Orrell, barrel maker", sprite: "npc_tam" }, go: "Read the contract with Tam at the Wicket of Last Courtesies",
        text: [`“Is that everything?” you ask. It is a very short contract.

“I, TAM ORRELL, OR A FRIEND, WILL GIVE THE LADY A HAND BEFORE THE BALL.”

“I need both of mine,” says Tam. He is very pale. “I make barrels.”

An old man is sweeping leaves by the gate. He stops, and he smiles at Tam. “Good luck, young man,” he says kindly. “It'll be all right. I promise.”`,
        `“Is that everything that you signed?” you ask.

“That's all,” says Tam. His face is completely white.

“I, Tam Orrell, or a friend who acts for me, promise to give the Lady a hand before the ball.”

“But I need both of my hands,” he says, “to make barrels.”

By the gate an old man is sweeping leaves. He stops, leans on his broom and smiles kindly at Tam. “Good luck, boy,” he says. “Everything will be fine. You have my word.”`,
          `“And that's the whole of it?” you ask.

“That's it,” says Tam. He's the colour of candle wax.

“I, Tam Orrell, or a friend on my behalf, undertake to give the Lady a hand before the ball.”

“Only I need the pair,” he says. “For the barrels.”

By the gate an old man has been sweeping up the leaves. He leans on his broom and gives Tam a kindly smile. “Best of luck, lad,” he says. “It'll all come right. You have my word.”`],
        question: "What does the contract NOT say?",
        choices: [
          { text: "It doesn't say WHOSE hand, or what kind of hand.", ok: true, result: "“A hand.” You can cut one off, or you can lend one. There may be other kinds too. And it says “or a friend”: that is you. Tam breathes for the first time in a while. In the orchard there is somebody who knows Lady Medlar." },
          { text: "It doesn't say when.", ok: false, result: "“Before the ball”: tonight. But it doesn't say WHOSE hand, or what KIND of hand. You can cut one off, or you can lend one, and there may be other kinds too. And it says “or a friend”: that is you. In the orchard there is somebody who knows Lady Medlar." },
          { text: "It doesn't say who the lady is.", ok: false, result: "There is a drawing of her, with the knife. But it doesn't say WHOSE hand, or what KIND of hand. You can cut one off, or you can lend one, and there may be other kinds too. And it says “or a friend”: that is you. In the orchard there is somebody who knows Lady Medlar." },
        ] },
      { type: "talk", at: "second_orchard", npc: PICKER, go: "Speak to the apple picker in the Orchard of Second Helpings",
        scene: "In a magic orchard. Whoever accepts an apple must pick apples for a year. Dame Quince offers one to the player, very kindly. The player has to refuse politely, without being rude and without saying yes, and then ask her about Lady Medlar.",
        open: ["“You look hungry, dear,” says an old lady on a ladder. She holds out the reddest apple that you have ever seen. “Would you like one?” Behind her, forty people are picking apples. They all shake their heads at you.",
          "“You look very hungry, dear,” says an old lady from the top of a ladder. She is offering you the reddest apple that you have ever seen. “Won't you have one?” Behind her about forty people are picking fruit, and all of them are shaking their heads at you. They are the ones who said yes.",
          "“You look famished, dear,” says an old lady from the top of a ladder. She's holding out the reddest apple you've ever seen. “Won't you have one?” Behind her some forty people are picking fruit, and every one of them is shaking their head at you."],
        goals: [
          { id: "no", text: "Refuse the apple politely", rule: "The player has refused the apple politely, without accepting it." },
          { id: "rule", text: "Ask how deals work here", rule: "The player has asked about the rules of deals or promises in the court." },
          { id: "medlar", text: "Ask what Lady Medlar likes", rule: "The player has asked about Lady Medlar, what she likes or her weakness." },
        ],
        script: [
          { say: ["“It's very sweet. Go on, take it.”", "“They are very sweet. Please, take one.”",
          "“They're ever so sweet. Do help yourself.”"], options: {
            easy: [
              { text: "“It looks lovely, but no, thank you.”", ok: true, why: "Something nice first, then “no, thank you”. Clear and polite." },
              { text: "“It looks lovely. Thank you!”", ok: false, why: "“Thank you” alone means yes! To refuse: “No, thank you.”" },
              { text: "“I don't want.”", ok: false, why: "“Want” needs an object, and it sounds rude: “No, thank you.”" }],
            mid: [
              { text: "“It looks lovely, but no, thank you.”", ok: true, why: "Praise it first, then refuse with “no, thank you”." },
              { text: "“It looks lovely, but no, thanks you.”", ok: false, why: "The expression is “thank you”, without “s”." },
              { text: "“It looks lovely, but not, thank you.”", ok: false, why: "To refuse we say “no”, not “not”." }],
            full: [
              { text: "“It does look tempting, but I'd rather not, if it's all the same to you.”", ok: true, why: "“I'd rather not”: a soft no. And “if it's all the same to you”, softer still." },
              { text: "“It does look tempting, but I'd rather no, if it's all the same to you.”", ok: false, why: "“I'd rather NOT.”" },
              { text: "“I wouldn't mind one, but it's all the same to me.”", ok: false, why: "“I wouldn't mind one” means that you want one! “I'd rather not.”" }] } },
          { say: ["She laughs, and she eats the apple herself. “Good manners! Most people just say thank you. What do you want to know?”", "She laughs and eats the apple herself. “Well done. So many people say ‘Oh, thank you’, and then they have to work here until next October. Now, what can I do for you? And be warned: I choose my words carefully.”",
          "She laughs, and takes a bite out of it herself. “Nicely done. You wouldn't believe how many of them say ‘Oh, thank you’, and that's them till next October. What can I do for you? And I choose my words, mind.”"], options: {
            easy: [
              { text: "“How do promises work here?”", ok: true, why: "“How do” + subject + verb." },
              { text: "“How work promises here?”", ok: false, why: "The question needs “do”: “How do promises work here?”" },
              { text: "“How do promises works here?”", ok: false, why: "“Promises” is plural, and after “do” there is no -s: “work”." }],
            mid: [
              { text: "“How do promises work here?”", ok: true, why: "In a question “do” goes before the subject." },
              { text: "“How does promises work here?”", ok: false, why: "“Promises” is plural, so we use “do”." },
              { text: "“How promises do work here?”", ok: false, why: "The order is “how do promises work”." }],
            full: [
              { text: "“Suppose somebody signs a thing without seeing what it could mean. Is there any way round it?”", ok: true, why: "“A way round” something: how to avoid it without breaking it." },
              { text: "“Suppose somebody signs a thing without seeing what it could mean. Is there any way of around it?”", ok: false, why: "“A way round it” or “a way around it”, without “of”." },
              { text: "“Suppose somebody firms a thing without seeing what it could mean. Is there any way round it?”", ok: false, why: "“Firmar” is “sign”. “Firm” is a company, or a good mattress." }] } },
          { say: ["“We count the WORDS, dear. Not what you wanted to say. If the words are true, the promise is kept.”", "“Only the words count, dear, not what you wanted to say with them. If you can make the words come true, you have kept your promise. It doesn't have to be in the way that the other person imagined.”",
          "“It's the words that count, dear, and never mind what was meant by them. If you can make the words come true, you've kept your promise. It needn't be the way that the other party had in mind.”"], options: {
            easy: [
              { text: "“What does Lady Medlar like?”", ok: true, why: "“What does she like?”: her tastes." },
              { text: "“What is Lady Medlar like?”", ok: false, why: "Correct, but it asks how she IS. For her tastes: “What does she like?”" },
              { text: "“What does Lady Medlar likes?”", ok: false, why: "After “does”, no -s: “like”." }],
            mid: [
              { text: "“What does Lady Medlar like?”", ok: true, why: "“What does + person + like?” asks about preferences." },
              { text: "“What does Lady Medlar likes?”", ok: false, why: "After “does” we use the verb without “s”." },
              { text: "“How does Lady Medlar like?”", ok: false, why: "For preferences we ask “what”, not “how”." }],
            full: [
              { text: "“Is there anything Lady Medlar's got a soft spot for?”", ok: true, why: "“Have a soft spot for” something: like it more than you should." },
              { text: "“Is there anything Lady Medlar's got a soft point for?”", ok: false, why: "“A soft SPOT for” something." },
              { text: "“Is there anything Lady Medlar's got a soft spot at?”", ok: false, why: "“A soft spot FOR” something." }] } },
        ],
        end: ["“Cards,” says Dame Quince at once. “She can't pass a table. She would play with a wolf, if he had a pack.” She looks at you, and one eye closes. “A funny word, ‘hand’,” she says. “I always think so when I'm playing.” And she goes back up the ladder. In front of the Wardrobe there is a way to the red tent, she says. If the way lets you.",
          "“Cards,” says Dame Quince immediately. “She has never been able to walk past a card table. She would play with a wolf if he brought his own cards.” She looks at you and closes one eye for a moment. “‘Hand’ is a funny old word,” she says. “I always think about it when somebody gives me cards.” Then she climbs back up the ladder.",
          "“Cards,” says Dame Quince, without a moment's thought. “She's never been known to walk past a table. She'd sit down with a wolf if he'd brought his own pack.” She gives you a look, and one of her eyes closes and opens again. “It's a funny old word, ‘hand’,” she says. “It always strikes me when I'm being dealt one.” And up the ladder she goes."],
        fail: "“Is that a yes, dear?” says Dame Quince, and she holds the apple a little closer. Forty people hold their breath. “Say it again, and take your time.”" },
      { type: "fight", at: "moth_wardrobe", foes: [dryad], go: "Get some clothes for the ball at the Moth Wardrobe", text: "Nobody goes into the red tent in dirty boots. You open the door of the Wardrobe. Between the coats there is a woman made of grey wood, with moths in her hair. Her tree was cut down to make this wardrobe. She has been inside it since then, waiting for somebody to open the door from the outside.", won: "She goes out past you, into the sun, and she puts one foot in the earth. The moths make you a jacket while you wait. They are quick, and they only eat one of the sleeves. Now, the red tent." },
      { type: "read", at: "card_pavilion", title: "How the nobles speak", prop: "ui_talk", go: "Play cards in the Pavilion of Idle Hands",
        text: [`You sit down at a table with three fairies. The one on your left has your hat in his eye: he likes it.

“If I win,” he says, “I take your hat. If you win, you take my cards. Agreed?”

You look at your cards. You have four queens. You look at his face. He has nothing at all, and he is smiling.

He didn't say “if I win THIS GAME”. He didn't say “if you win, I LOSE my turn”. Somewhere in that sentence there is a small hole, and he is waiting for you to walk into it.`,
        `You are sitting at a table with three fairies. The one on your left cannot stop looking at your hat.

“If I win,” he says politely, “your hat is mine. If you win, you can have my cards. Do you agree?”

You have four queens, which is very good. From his face, he has nothing, but he is smiling happily.

Then you think about his sentence again. If he wins what, exactly? He hasn't said “this game”, and he hasn't said “today”. There is a small hole in his promise, and he is waiting for you to fall into it.`,
          `You find yourself at a table with three fairies. The one on your left can't take his eyes off your hat.

“If I win,” he says pleasantly, “your hat's mine. Should you win, you may have my cards. Are we agreed?”

You've got four queens. From the look of him he's got nothing whatever, and he's beaming.

It's then that you start going over the sentence again. If he wins. Wins what, exactly? He hasn't said this game. He hasn't said today. There's a small neat hole in the middle of it, and he's waiting for you to step in.`],
        question: "What do you answer?",
        choices: [
          { text: "“If you win THIS hand, now, yes. And if I do, I keep the whole pack.”", ok: true, result: "He looks at you with new respect, and he puts his cards down. You take the pack: it is old, it is painted by hand, and it bites a little. “This hand,” you say again to yourself, and you stop. A HAND. The cards that you hold are called a hand. You run to the Russet Hall." },
          { text: "“Agreed!”", ok: false, result: "You win. But he never said WHICH game, so he takes your hat anyway, because he won one in 1604. You get his cards, though: that part was clear. You look at them. A HAND. The cards that you hold are called a hand! You run to the Russet Hall without a hat." },
          { text: "“I never bet with strangers.”", ok: false, result: "“Then let me introduce myself,” he says, and that takes an hour. In the end he is so tired of you that he gives you his cards and goes home. You look at them. A HAND. The cards that you hold are called a hand! You run to the Russet Hall." },
        ] },
      { type: "choose", at: "russet_hall", save: "hand", go: "Keep Tam's promise in the Russet Hall", npc: MEDLAR,
        text: [`The musicians are ready. Lady Medlar is standing next to a very large cake with a very large knife.

“Mr Orrell,” she says sweetly. “You promised to give me a hand.”

“His friend will do it,” you say. “It's in the contract.”

“How nice. Left or right?”

Everybody in the hall leans forward. You have a pack of cards in your pocket. You also have two good arms, and there are four hundred dirty plates behind her.`,
        `The music has started, and now it stops again. Lady Medlar is standing next to an enormous cake, and she is holding an enormous knife.

“Mr Orrell,” she says in a very sweet and dangerous voice, “I believe that you were going to give me a hand.”

“A friend will do it for him,” you say. “The contract allows it.”

“So it does. Which hand will it be, the left or the right?”

Everybody in the hall moves closer to listen. You have a pack of cards in your pocket. You also have two good arms, and behind her, in the kitchen, there are about four hundred dirty plates.`,
          `The band has struck up, and stopped again. Lady Medlar is standing by an enormous cake, with a knife to match.

“Mr Orrell,” she says, as sweet as a wasp in jam. “I believe that you were going to give me a hand.”

“A friend's doing it for him,” you say. “It's in the contract.”

“So it is. Would that be the left, or the right?”

The whole hall leans in to hear. In your pocket there's a pack of cards. You've also got two perfectly good arms; and beyond her, in the kitchen, you can see something like four hundred dirty plates.`],
        question: "How do you give the lady a hand?",
        choices: [
          { id: "cards", text: "Deal her five cards.", result: "You put them on the cake, one, two, three, four, five. “There you are, my lady. A hand.” It is so quiet that you can hear the moths eating. Then Lady Medlar begins to laugh. She laughs until she has to hold on to the cake. She picks up her cards, and she looks at them, and she stops. “Is that,” she says, “four QUEENS?” The ball starts two hours late.", gift: { shards: 5 } },
          { id: "help", text: "Take off your jacket and help her with the plates.", result: "“To give somebody a hand: to help them,” you say, and you pick up a plate. She opens her mouth, and shuts it again. It is true, so the promise is kept. You wash until the moon is high. Round about plate three hundred, she picks up a cloth and starts to dry. “You know,” she says quietly, “somebody in this forest breaks his word every single day. And nothing grows on him at all.”", gift: { items: ["scroll", "potion"] } },
        ] },
    ],
    epilogueOn: "hand",
    epilogue: { cards: "Tam Orrell has gone home with both hands in his pockets. He says that he'll never sign anything again. Lady Medlar has asked where you live.", help: "Tam Orrell has gone home with both hands in his pockets. You have very clean ones. At the ball they are still talking about the shine on the spoons." },
    reward: { xp: 185, shards: 8, items: ["potion", "scroll"], piece: "russet_ring", best: ["aegis"] },
  },

  m12_2: {
    code: "M12-2", bestAt: 5, title: "A Gap in Every Sentence", kind: "A stolen name", minutes: 15,
    about: "Somebody has stolen a woman's name, and the word has disappeared with it. Find out which word it is.",
    intro: [`Hunter,

This is going to sound strange, and I can't help it, because one of the words that I need is missing.

In the forest of the Russet Court there is a woman who takes people across the river. Somebody has stolen her name. Nobody can call her. Worse, her name was also a normal word, and now that word has gone from the whole forest. When people want to say it, there is a hole in the sentence. They stop, they open their mouths, and nothing comes out.

And roots are growing from her feet, as if she had broken a promise. She says that she has never promised anything.

Listen to the sentences with holes. If you put them together, there must be only one word that fits them all. Find it, and bring it back to her.`,
      `Hunter,

This letter will sound a little strange, because there is a word that I cannot use.

There is a woman in the fairy court who takes people across the river in her boat. Somebody has stolen her name, so nobody can call her, which is very bad for her job. It is worse than that: her name was also an ordinary word, and that word has disappeared from the whole forest. When people need it, they stop in the middle of the sentence with their mouths open.

Also, roots are growing from her feet. That only happens to people who have broken a promise, and she says that she has never made one.

Collect the sentences that have a hole in them. In the end you will find that there is only one word which fits all of them. I would tell you what it is, but, as you see, I can't.`,
          `Hunter,

I ought to warn you that this will read oddly. I'm a word short.

There's a woman in the Russet Court who works the ford. Her name's been stolen, so that there's no way of calling her, which for a ferrywoman is awkward. What makes it worse is that her name was an ordinary word as well, and it's gone from the whole forest. People get as far as needing it, and stop, with their mouths open, like a cart at the edge of a broken bridge.

And she's putting down roots. That only happens to somebody who's broken a promise, and she swears that she's never made one.

Collect the sentences with the holes in them. Sooner or later you'll find that there's only one word which would fill the lot. I'd tell you what it is myself, but as you see I can't.`],
    steps: [
      { type: "talk", at: "turncoat_ford", npc: FERRY, go: "Speak to the ferrywoman at Turncoat Ford",
        scene: "On the bank of a river that changes direction. The ferrywoman has lost her name, and small roots are growing from her feet. The player collects the sentences in which her name is missing.",
        open: ["A woman is sitting on the bank with her feet in the water. Thin brown roots are coming out of her toes. “I'd tell you my name,” she says, “but.” And she stops.",
          "A woman is sitting by the river with her feet in the water. Thin brown roots are growing from her toes. “I would tell you my name,” she says, “but.” Her sentence stops there, because there is nothing after it.",
          "A woman is sitting on the bank, trailing her feet in the water. There are fine brown roots growing out of her toes. “I'd introduce myself,” she says, “only.” And there the sentence ends, like a jetty."],
        goals: [
          { id: "when", text: "Ask when it happened", rule: "The player has asked when or how she lost her name." },
          { id: "holes", text: "Ask for sentences with the missing word", rule: "The player has asked for examples of sentences or situations where the word is missing." },
          { id: "roots", text: "Ask about the roots", rule: "The player has asked about her feet, the roots, or whether she has promised something." },
        ],
        script: [
          { say: ["“People used to call me from the other side. Now they just shout ‘Er!’”", "“People used to shout my name from the other side of the river, so that I would come with my boat. Now they only shout ‘Hey!’, and there is a bird who answers to that.”",
          "“People used to call me from the far bank. Now all I get is ‘I say!’, and there's a heron who answers to that.”"], options: {
            easy: [
              { text: "“When did you lose your name?”", ok: true, why: "“When did you” + simple verb." },
              { text: "“When you lost your name?”", ok: false, why: "The question needs “did”: “When did you lose…?”" },
              { text: "“When did you loose your name?”", ok: false, why: "“Lose” (perder) has one O. “Loose” is not tight." }],
            mid: [
              { text: "“When did you lose your name?”", ok: true, why: "For a finished moment in the past we use “did” + verb." },
              { text: "“When did you lost your name?”", ok: false, why: "After “did” we use the basic verb." },
              { text: "“When you lost your name did?”", ok: false, why: "The order is “when did you lose”." }],
            full: [
              { text: "“When did you first notice it had gone missing?”", ok: true, why: "“Go missing”: disappear. “Had gone”: before you noticed." },
              { text: "“When did you first notice it had gone lost?”", ok: false, why: "Things “go missing” or “get lost”." },
              { text: "“When have you first noticed it had gone missing?”", ok: false, why: "“When” + a finished moment: “When did you first notice…?”" }] } },
          { say: ["“Eight days ago. I woke up, and it wasn't there. I felt for it with my tongue, like a tooth.”", "“Eight days ago. I woke up and it was gone. I keep looking for it in my head, as you touch the place where a tooth used to be.”",
          "“Eight days back. I woke up and it simply wasn't there. I kept feeling for it, the way you do with a tooth.”"], options: {
            easy: [
              { text: "“Can you tell me a sentence where the word is missing?”", ok: true, why: "“Is missing”: it isn't there, and it should be." },
              { text: "“Can you tell me a sentence where the word misses?”", ok: false, why: "“Is missing”. If a word “misses”, it wants somebody back." },
              { text: "“Can you say me a sentence where the word is missing?”", ok: false, why: "“Tell” somebody something: “Can you tell me…?”" }],
            mid: [
              { text: "“Can you tell me a sentence where the word is missing?”", ok: true, why: "“Can you tell me…?” is a polite way to ask." },
              { text: "“Can you say me a sentence where the word is missing?”", ok: false, why: "We “tell” somebody something, or “say” something to somebody." },
              { text: "“Can you tell me a sentence where is the word missing?”", ok: false, why: "After “where” in this sentence, the subject goes before “is”." }],
            full: [
              { text: "“Where do you tend to trip over it, when you're talking?”", ok: true, why: "“Trip over” something: here, a hole in a sentence." },
              { text: "“Where do you tend to trip on over it, when you're talking?”", ok: false, why: "“Trip over it”, or “trip on it”, not both." },
              { text: "“Where do you use to trip over it, when you're talking?”", ok: false, why: "For a present habit, “tend to” or “usually”." }] } },
          { say: ["“Before dinner, good families say… And the Queen: you don't call her ‘you’, you call her ‘Your…’ And a good dancer moves with…” She lifts her hands, and lets them fall.", "“In a good family, somebody says… before a meal. And you never call the Queen ‘you’. You always say ‘Your…’ And when somebody dances really beautifully, they say that she is full of…” She moves her hands, but the word does not come.",
          "“Before a meal, in a good family, somebody says… And you'd never address the Queen as ‘you’, it's always ‘Your…’ And a really fine dancer, she's so full of…” Her hands go up, and come down again with nothing in them."], options: {
            easy: [
              { text: "“And the roots? Did you break a promise?”", ok: true, why: "“Break a promise”: not do what you promised." },
              { text: "“And the roots? Did you broke a promise?”", ok: false, why: "After “did”, the simple verb: “break”." },
              { text: "“And the roots? Did you brake a promise?”", ok: false, why: "You “break” a promise. You “brake” a car." }],
            mid: [
              { text: "“And the roots? Have you broken a promise?”", ok: true, why: "Present perfect asks about your life until now." },
              { text: "“And the roots? Have you broke a promise?”", ok: false, why: "The past participle is “broken”." },
              { text: "“And the roots? Did you ever broken a promise?”", ok: false, why: "After “did” we don't use the participle." }],
            full: [
              { text: "“And you're quite sure you've never gone back on your word?”", ok: true, why: "“Go back on your word”: not keep a promise." },
              { text: "“And you're quite sure you've never gone back off your word?”", ok: false, why: "“Go back ON your word.”" },
              { text: "“And you're quite sure you've never gone back in your word?”", ok: false, why: "“Go back ON your word.”" }] } },
        ],
        end: ["“I have never promised anything in my life,” she says. “I say ‘I'll try’.” She looks at her feet. Another small root is looking for the ground. “If somebody else had my name, and signed with it,” she says slowly, “who would the promise belong to?” The river stops, thinks, and starts to run the other way.",
          "“I have never promised anything to anybody,” she says. “I always say ‘I will see what I can do’. You learn to do that here.” She looks down, where another little root is looking for the ground. “But if somebody took my name,” she says slowly, “and used it to make a promise, whose promise is that?” The river stops, thinks about it and starts to run in the other direction.",
          "“I've never promised anybody anything,” she says. “I say ‘I'll see what I can do’. You learn that, here.” She looks down. Another little root is feeling about for the ground. “But if somebody had got hold of my name,” she says slowly, “and signed with it. Whose promise would that be?” The river comes to a stop, considers, and sets off in the other direction."],
        fail: "“I'm so sorry,” says the ferrywoman. “Did you leave a word out, or was that me?” She puts a hand behind her ear. “Once more?”" },
      { type: "fight", at: "rooted_avenue", foes: [vine], go: "Listen to the trees in the Avenue of the Rooted", text: "The trees here used to be people, and some of them still talk. You want to ask them about the missing word. But one of the trees isn't a tree. It is a thin man made of climbing plants, and in the middle of him there is a mouth. He has been standing there very politely, waiting for you to come and ask him something.", won: "He unties himself and goes away along the ground. “Thank you,” whispers an oak. “He ate the postman. Now, that word. Let me think. When a great man loses everything in one day, people call it a fall from… From…” The oak goes red, all over. “I used to know that,” it says." },
      { type: "read", at: "second_orchard", title: "Four sentences", prop: "ui_read", go: "Compare the sentences in the Orchard of Second Helpings",
        text: [`You sit down under a tree (you don't touch the apples) and write down everything that you have heard:

Before dinner, they say ____.
The Queen is called “Your ____”.
A good dancer moves with ____.
A great man who loses everything: a fall from ____.

A picker reads them over your shoulder. “And I owe Dame Quince forty apples,” he says. “They were for Monday. She has given me three more days. She calls it a ____ period.”

It is one word. It is also a woman's name.`,
        `You find a dry place under a tree, keep your hands far from the apples and write a list.

“Before a meal somebody says ____. You call the Queen ‘Your ____’. A good dancer is full of ____. When an important person loses everything, people call it a fall from ____.”

One of the apple pickers has been reading over your shoulder. “I had to give her forty apples on Monday,” he says, “but I didn't have them. She has given me three days' ____,” which means extra time to pay.

It is one word, and it fits all five sentences. It would also be a very nice name for a woman.`,
          `You find a dry place under a tree, keep your hands well away from the apples, and make a list.

“Before a meal one says ____. The Queen is addressed as ‘Your ____’. A fine dancer is full of ____. When a great man is ruined overnight, that's a fall from ____.”

One of the pickers has been reading over your shoulder. “I was due to hand in forty apples on Monday,” he says, “and I hadn't got them. She's let me have three days' ____.”

It's one word, and it fits all five. It would also, you notice, make rather a nice name.`],
        question: "What is the missing word?",
        choices: [
          { text: "Grace.", ok: true, result: "You can't say it aloud: nobody can. But you write it down, and the letters shine a little. Say grace. Your Grace. A fall from grace. It fits everywhere, like water. You fold the paper and go to the place where they sell second-hand words." },
          { text: "Mercy.", ok: false, result: "“Your Mercy”? “She moves with mercy”? It fits one hole, not five. The picker takes your charcoal stick and writes: G, R, A… Say GRACE! Your GRACE! A fall from GRACE! You fold the paper and go to the place where they sell second-hand words." },
          { text: "Honour.", ok: false, result: "“Your Honour” is for a judge. And nobody says honour before dinner. It must fit ALL the holes. The picker takes your charcoal stick and writes: G, R, A… Say GRACE! Your GRACE! A fall from GRACE! You fold the paper and go to the place where they sell second-hand words." },
        ] },
      { type: "talk", at: "halfpenny_market", npc: NINEPENCE_TALK, go: "Speak to Ninepence at Halfpenny Market",
        scene: "At a stall full of glass jars. In each jar there is a second-hand word. Ninepence the goblin has the ferrywoman's name in a jar with the label ON LOAN. He only gives it to somebody who can name it, and the player shows him the paper.",
        open: ["The jars hum. On the labels it says “PLEASE, slightly used” and “SORRY, never opened”. “Buying or selling?” asks a very fat goblin.",
          "The jars make a soft noise, because each one has a second-hand word inside. “Please,” says one label, “slightly used.” “Sorry,” says another, “like new. Never said.” “Are we buying or selling?” asks a very fat goblin.",
          "The jars hum gently. “Please,” says one label, “some wear.” “Sorry,” says another, “as new. Never used.” “Are we buying, or are we selling?” enquires an extremely fat goblin."],
        goals: [
          { id: "ask", text: "Ask about the jar with the label “ON LOAN”", rule: "The player has asked about the jar on loan or about a stolen name." },
          { id: "name", text: "Show him that you know the name", rule: "The player has said, written or shown that the name is Grace." },
          { id: "who", text: "Ask who borrowed it", rule: "The player has asked who borrowed the name or what for." },
        ],
        script: [
          { say: ["“I have some lovely adjectives today. Fresh in.”", "“I have some lovely adjectives that arrived this morning. Or there is a verb that is very cheap, because it is irregular.”",
          "“I've some charming adjectives, came in this morning. Or there's a verb going cheap. It's irregular.”"], options: {
            easy: [
              { text: "“I'm looking for a name. What's in that jar?”", ok: true, why: "“Look for”: try to find. And a simple question." },
              { text: "“I'm looking a name. What's in that jar?”", ok: false, why: "“Look FOR” something: try to find it." },
              { text: "“I'm searching a name. What's in that jar?”", ok: false, why: "“Search FOR” or “look for” a name. If you search a person, you look in their pockets." }],
            mid: [
              { text: "“I'm looking for a name. What is in that jar?”", ok: true, why: "“Look for” means to try to find something." },
              { text: "“I'm looking a name. What is in that jar?”", ok: false, why: "The verb needs “for”: “looking for”." },
              { text: "“I'm looking for a name. What there is in that jar?”", ok: false, why: "The question is “what is in that jar?”" }],
            full: [
              { text: "“I'm just looking, thanks. That one marked ‘on loan’, though: whose would that be?”", ok: true, why: "“I'm just looking, thanks”: the most useful sentence in any market." },
              { text: "“I'm just looking, thanks. That one marked ‘on loan’, though: who's would that be?”", ok: false, why: "“Whose”: de quién. “Who's” is “who is”." },
              { text: "“I'm only seeing, thanks. That one marked ‘on loan’, though: whose would that be?”", ok: false, why: "In a shop: “I'm just looking, thanks.”" }] } },
          { say: ["“That? A name. It has an owner, more or less. I only give it to a person who can say what it is. And NOBODY can say it!” He laughs until the jars shake.", "“That is a name. It used to belong to somebody. This is my rule: if you can tell me what it is, it is yours. And the best part is that nobody can!” He laughs so much that the jars shake.",
          "“That's a name, that is. Somebody's, once. House rule: if you can tell me what it is, it's yours. And the beauty of it is that nobody can!” He laughs until the jars rattle."], options: {
            easy: [
              { text: "“I can't say it, but I can write it.” (You show him the paper.)", ok: true, why: "“Can” and “can't”, and a very good idea." },
              { text: "“I can't say it, but I can to write it.”", ok: false, why: "After “can”, no “to”: “I can write it.”" },
              { text: "“I can't tell it, but I can write it.”", ok: false, why: "You “say” a word: “I can't say it.”" }],
            mid: [
              { text: "“I can't say it, but I can write it.” (You show him the paper.)", ok: true, why: "After “can” we use the verb without “to”." },
              { text: "“I can't to say it, but I can write it.” (You show him the paper.)", ok: false, why: "After “can't” there is no “to”." },
              { text: "“I can't say it, but I can to write it.” (You show him the paper.)", ok: false, why: "After “can” there is no “to”." }],
            full: [
              { text: "“You only said ‘tell me’. You never said out loud.” (You put the paper on the counter.)", ok: true, why: "The exact words are what counts here. And he knows it." },
              { text: "“You only told ‘tell me’. You never told out loud.”", ok: false, why: "For the exact words, “say”: “You only said ‘tell me’.”" },
              { text: "“You only said ‘tell me’. You never said to loud voice.”", ok: false, why: "“En voz alta” is “out loud” or “aloud”." }] } },
          { say: ["He reads it. He stops laughing. He reads it again, upside down. “Hm,” he says.", "He reads the paper and slowly stops laughing. “Ah,” he says. “Yes. I see that I will have to change that rule.”",
          "He reads it. The laugh goes out of him slowly, like air out of a cushion. “Ah,” he says. “Yes. I see I shall have to get that rule looked at.”"], options: {
            easy: [
              { text: "“Who borrowed it?”", ok: true, why: "“Borrow”: take for a time. “Who” is the subject." },
              { text: "“Who lent it?”", ok: false, why: "HE lent it! The other person “borrowed” it." },
              { text: "“Who did borrow it?”", ok: false, why: "“Who” is the subject, so no “did”: “Who borrowed it?”" }],
            mid: [
              { text: "“Who did you lend it to?”", ok: true, why: "“Lend to” somebody: “to” can go at the end." },
              { text: "“Who did you lent it to?”", ok: false, why: "After “did” we use the basic verb." },
              { text: "“Who did you borrow it to?”", ok: false, why: "You “lend” something to somebody, and you “borrow” from somebody." }],
            full: [
              { text: "“And who was it you lent it out to?”", ok: true, why: "“Lend” something “out to” somebody. The preposition goes at the end." },
              { text: "“And who was it you borrowed it out to?”", ok: false, why: "He gave it, so he “lent” it. The other one “borrowed” it." },
              { text: "“And to who was it you lent it out to?”", ok: false, why: "Only one “to”: “who was it you lent it out to?”" }] } },
        ],
        end: ["“A client,” says Ninepence. “He wanted it for one day, to sign something. I don't ask WHAT. He brought it back a little dirty. An old man, with a broom. I never looked at his face.” He gives you the jar. It is warm, and it weighs nothing. “He's a very good client,” he says. “He takes one every week.”",
          "“A gentleman,” says Ninepence. “He wanted it for one day, to sign a promise with it. It was not HIS name, of course. I never ask questions. When it came back it was a little dirty. He was an old man with a broom.” He frowns. “It is strange, but I can't remember his face.” The jar is warm and weighs nothing at all. “He is a very good customer,” the goblin says. “He takes a name every week.”",
          "“A gentleman,” says Ninepence. “Wanted it for the day, to put his name to something. Well, not HIS name, obviously. I never enquire. It came back a bit grubby. Elderly party, with a broom.” He frowns. “It's a funny thing, I couldn't tell you what he looked like.” The jar's warm, and it weighs nothing at all. “One of my regulars,” he says. “He has one every week.”"],
        fail: "Ninepence catches your sentence in a jar, and holds it up to the light. “Look at that,” he says. “There's a hole in it. I couldn't give you a halfpenny. Try another.”" },
      { type: "choose", at: "turncoat_ford", save: "grace", go: "Give the name back at Turncoat Ford", npc: { name: "The ferrywoman and Pip", sprite: "npc_ferry" },
        text: [`You open the jar. The word comes out, and you hear it all over the forest, like a bell. People finish their sentences. An oak says “GRACE! I KNEW it!”

“Grace,” says the ferrywoman. She says it three times. The roots fall off her feet.

Behind you, a small page in the uniform of the court is looking at the jar. “I've never had one,” he says. “They call me ‘pip’, because I'm small. It isn't a name, it's a seed.” He looks at Grace. “Is it very big, a name?” he asks. “Could two people use one?”

Grace looks at you. If she shares it, it will always be a little thin. But he is a page: he can go everywhere, and nobody notices him.`,
        `You open the jar. The word flies up like a bird, and you can hear it arrive all over the forest, as people finally finish their sentences. “GRACE!” shouts a tree far away. “I KNEW it was grace!”

“Grace,” says the ferrywoman, to see how it feels. “Grace. Grace.” The roots fall off her feet.

Behind you there is a very small page, a boy who carries messages for the court. He is looking at the empty jar. “I have never had a name,” he says. “They call me ‘pip’, but only because I am small. A pip is the seed that you spit out of an apple.” He thinks. “Is there a lot in a name?” he asks. “I mean, is it enough for two people?”

Grace looks at you. If she shares it, her name will always be a little weak. However, he is a page, and there is no place at court where a page cannot go.`,
          `You take out the stopper. The word goes up like a lark, and you can hear it land in one place after another, right across the forest, as people get to the end of what they were saying. “GRACE!” roars an oak in the distance. “I KNEW it was grace!”

“Grace,” says the ferrywoman, trying it on. “Grace. Grace.” The roots drop off her feet.

There's a very small page behind you in the livery of the court, looking at the empty jar. “I've never had one of those,” he says. “They call me ‘pip’, but that's only on account of my size. It isn't a name. It's something you spit out.” He considers. “Is there much in a name?” he asks. “I mean, would it go round two?”

Grace turns to you. If it's shared, it'll always be a bit thin at the elbows. On the other hand he's a page, and there's nowhere at court that a page can't go.`],
        question: "What do you say?",
        choices: [
          { id: "share", text: "“There's enough for two.”", result: "She breaks it, very carefully, like bread. She keeps “Grace”, and he takes “Percival Grace, called Pip”, and for a moment he can't speak. Then he runs off. In an hour he is back, out of breath, with a list from the goblin's desk: every name that has ever been borrowed, and who from. “I just walked in,” he says. “Nobody EVER looks at me.”", gift: { shards: 5 } },
          { id: "whole", text: "“It's hers. She's only just got it back.”", result: "The page nods. He is used to it. Grace puts the word away, whole and heavy and shining, and she fills a small bottle from the river. “It goes both ways,” she says. “Drink it when something is coming at you. It'll think again.” You look round for the page, to say something kind. You can't call him, of course.", gift: { items: ["potion", "potion"] } },
        ] },
    ],
    epilogueOn: "grace",
    epilogue: { share: "At Turncoat Ford people shout “Grace!”, and sometimes two people answer. It is a slightly thin name, but it is warm.", whole: "At Turncoat Ford people shout “Grace!”, and she comes. On the other bank a small page is practising names on a frog." },
    reward: { xp: 205, shards: 9, items: ["potion", "aegis"], piece: "russet_boots", best: ["scroll"] },
  },

  m12_3: {
    code: "M12-3", bestAt: 7, title: "Twelve Chairs, Thirteen Guests", kind: "Intrigue", minutes: 16,
    about: "There are twelve chairs at court and, since the storm, thirteen nobles. Find the extra one, politely.",
    intro: [`Hunter,

The hall of the Russet Court has twelve chairs, for twelve nobles. It has been like this for three hundred years.

Ten nights ago there was a storm. Since then there have been thirteen nobles. All of them say that they have always been there. All of them remember all the others. It is some kind of magic, and it is very well done.

The Queen would like to know who the extra one is. But there is a small difficulty. If you call a real noble a liar, it is an insult, and there are twelve of them, and they all have swords.

So be polite, and be exact. Find out where everybody was on the night of the storm. And remember: in that court nobody lies the way that we do.`,
      `Hunter,

The hall of the fairy court has twelve chairs, because the court has twelve nobles. It has been like that for three hundred years.

Ten nights ago there was a storm, and since then thirteen nobles have wanted to sit down. Each one says that they have always been there, and each one remembers all the others. It is a very clever spell.

The Queen wants somebody to discover which one does not belong. The problem is that if you call a real noble a liar, it is a terrible insult, and twelve of them are real and armed.

So be polite and think carefully. Find out where everybody was on the night of the storm. And remember that fairies don't lie in the same way that we do.`,
          `Hunter,

The Russet Hall has twelve chairs in it, for a court of twelve. That's been the arrangement for three hundred years.

Ten nights ago they had a storm. Ever since then there have been thirteen people wanting to sit down. Each of them will tell you that they've always been there, and what's more, each remembers all the rest. It's an enchantment of some sort, and a very handsome piece of work.

The Queen would be obliged if somebody could establish which of them is surplus. The difficulty is that calling a real one a liar is a mortal insult; there'd be twelve of those, and they're all armed.

So mind your manners, and mind your logic. Find out where everybody was on the night of the storm. And bear in mind that the fairy way of lying isn't at all like ours.`],
    steps: [
      { type: "read", at: "bramble_lodge", title: "The night of the storm", prop: "ui_read", go: "Read the register at Bramble Lodge",
        text: [`The thorn knights write down everything. You read:

“NIGHT OF THE STORM.
Nine nobles: at the Queen's table all night. We saw them.
Lord Linden Fallow: came in at midnight, WET.
Dame Rue: we didn't see her. We suppose that she was in the hall.
Sir Thistledown: we didn't see him. We suppose that he was in the hall.”

“ ‘We suppose’?” you ask.

The knight goes red. “It was raining,” he says.`,
        `The thorn knights may be strange, but they write everything down.

“Night of the Great Storm. Nine nobles ate with the Queen until morning, and everybody saw them. Lord Linden Fallow came in at midnight, very wet. Dame Rue was probably inside. Sir Thistledown was probably inside.”

“Probably?” you say.

The knight looks a little embarrassed. “It was raining very hard,” he says.`,
          `Say what you like about the thorn knights, they keep records.

“Night of the Great Storm. Nine of the court at table with Her Majesty until dawn, seen by all. Lord Linden Fallow: came in at midnight, dripping. Dame Rue: presumably indoors. Sir Thistledown: presumably indoors.”

“Presumably?” you say.

The knight goes slightly pink about the thorns. “It was coming down in sheets,” he says.`],
        question: "Who can the extra guest be?",
        choices: [
          { text: "Fallow, Rue or Thistledown.", ok: true, result: "The nine at the table were seen all night, so it is one of the other three. Fallow was outside, but that isn't a crime. And “we suppose” isn't “we saw”. The question is what each of them was sitting on. You go to see the person who looks after the chairs." },
          { text: "Fallow, of course. He was wet.", ok: false, result: "He was outside: it's odd, but it proves nothing. The knights didn't see Rue or Thistledown either: “we suppose” isn't “we saw”. So there are THREE. The question is what each of them was sitting on. You go to see the person who looks after the chairs." },
          { text: "One of the nine at the table.", ok: false, result: "They were seen all night, by everybody. It must be one of the three that the knights did NOT see: Fallow was outside, and for Rue and Thistledown it only says “we suppose”. The question is what each of them was sitting on. You go to see the person who looks after the chairs." },
        ] },
      { type: "talk", at: "chairmenders_hollow", npc: BODGER, go: "Speak to the apprentice in the Chairmender's Hollow",
        scene: "In an open-air workshop full of chairs that growl and bite. The player asks the apprentice Tansel which chairs were in the workshop on the night of the storm, and discovers that Sir Thistledown's chair was there all night.",
        open: ["A chair runs past you on four legs. “Shut the gate!” shouts somebody with a bandage. “Don't sit on that one! It hasn't eaten!”",
          "A chair runs past you like a horse. “Close the gate!” shouts a boy with a bandage on his hand. “And don't sit on that one, he hasn't had his dinner!”",
          "A chair gallops past you. “Gate!” yells somebody with a bandaged hand. “And I wouldn't sit there, if I were you, he's not had his dinner!”"],
        goals: [
          { id: "job", text: "Ask about the work, or about the chairs", rule: "The player has asked about the chairs, the work or the injury." },
          { id: "night", text: "Ask which chairs were here on the night of the storm", rule: "The player has asked about the night of the storm or what chairs were there." },
          { id: "proof", text: "Ask to see the repair note", rule: "The player has asked for a repair note or proof, or whether Tansel is sure." },
        ],
        script: [
          { say: ["“There. Sorry. He's only young. How can I help?”", "“I've got you! Sorry about that. He is only a small stool, and he will learn. My name is Tansel, and I repair chairs. What can I do for you?”",
          "“Got you. Sorry about that, he's only a stool, he'll grow out of it. What can I do for you?”"], options: {
            easy: [
              { text: "“Does it hurt?” (You look at the bandage.)", ok: true, why: "“Does it hurt?”: ¿duele?" },
              { text: "“Is it hurting you much of pain?”", ok: false, why: "Simply: “Does it hurt?”" },
              { text: "“Do it hurt?”", ok: false, why: "“It” takes “does”: “Does it hurt?”" }],
            mid: [
              { text: "“Does your hand hurt?” (You look at the bandage.)", ok: true, why: "“Does it hurt?” asks about pain now." },
              { text: "“Does your hand hurts?” (You look at the bandage.)", ok: false, why: "After “does” we use the verb without “s”." },
              { text: "“Is your hand hurt you?” (You look at the bandage.)", ok: false, why: "The question is “does your hand hurt?”" }],
            full: [
              { text: "“They look like quite a handful.”", ok: true, why: "“A handful”: difficult to control. Children, dogs and, here, chairs." },
              { text: "“They look like quite a hand.”", ok: false, why: "“A handful”: something difficult to control." },
              { text: "“They look like quite a full hand.”", ok: false, why: "“A handful”, one word." }] } },
          { say: ["“The Queen's twelve? Lions, all of them. They come here when they break a leg.”", "“The Queen's twelve chairs? They are very wild, bless them. But if one of them breaks a leg, we have to stay up with it all night.”",
          "“The Queen's twelve? Proper brutes, bless them. But if one goes lame, it's us that have to sit up with it.”"], options: {
            easy: [
              { text: "“Were any of them here on the night of the storm?”", ok: true, why: "“Were any of them…?”: plural, past." },
              { text: "“Was any of them here at the night of the storm?”", ok: false, why: "“Were any of them”, and “ON the night of the storm”." },
              { text: "“Any of them was here on the night of the storm?”", ok: false, why: "In a question the verb goes first: “Were any of them…?”" }],
            mid: [
              { text: "“Were any of them here on the night of the storm?”", ok: true, why: "“Any of them” + plural verb: “were”." },
              { text: "“Was any of them here at the night of the storm?”", ok: false, why: "We say “on the night”, not “at the night”." },
              { text: "“Did any of them were here on the night of the storm?”", ok: false, why: "With “were” we don't use “did”." }],
            full: [
              { text: "“You didn't happen to have one in on the night of the storm, did you?”", ok: true, why: "“Happen to”: by chance. And a negative with “did you?”, which hides how much you care." },
              { text: "“You didn't happen having one in on the night of the storm, did you?”", ok: false, why: "“Happen TO have”." },
              { text: "“You didn't happen to have one in on the night of the storm, didn't you?”", ok: false, why: "Negative sentence, positive tag: “did you?”" }] } },
          { say: ["“Only one! It arrived when it was getting dark, with a broken leg, and it left in the morning. It cried all night. I held its arm.”", "“Only one. It arrived in the evening with a broken leg, and it left in the morning. The thunder made it very nervous, so I sat next to it and held its arm.”",
          "“Just the one. In at dusk with a split leg, and out again at dawn. Didn't half carry on, with the thunder. I sat up and held its arm.”"], options: {
            easy: [
              { text: "“Whose chair was it?”", ok: true, why: "“Whose” + noun: de quién." },
              { text: "“Who's chair was it?”", ok: false, why: "“Who's” is “who is”. For possession, “whose”." },
              { text: "“Of who was the chair?”", ok: false, why: "“Whose chair was it?”" }],
            mid: [
              { text: "“Whose chair was it?”", ok: true, why: "“Whose” asks who something belongs to." },
              { text: "“Who's chair was it?”", ok: false, why: "“Who's” means “who is”. For possession it is “whose”." },
              { text: "“Of who was the chair?”", ok: false, why: "We don't ask like that: “whose chair”." }],
            full: [
              { text: "“I don't suppose there's a repair note with a name on it?”", ok: true, why: "“I don't suppose there's…”: asking for something as if you didn't expect it." },
              { text: "“I don't suppose there's a recipe with a name on it?”", ok: false, why: "A “repair note” is the paper for a repair. With a “recipe” you make soup." },
              { text: "“I suppose there isn't a repair note with a name in it, isn't it?”", ok: false, why: "“There isn't…, is there?”, and a name is “on” a repair note." }] } },
        ],
        end: ["Tansel looks in a box, and gives you a piece of paper with tooth marks. “IN: at dusk. OUT: at dawn. One chair, left back leg. Owner: SIR THISTLEDOWN.” “Lovely chair,” says Tansel. “I hope he's good to it.” A stool puts its head on your knee. You understand that it isn't lunch time yet, and you leave.",
          "Tansel looks in a box and finds a piece of paper with tooth marks on it. It is the note for the repair. “Arrived in the evening, left in the morning. One chair, back leg broken. Owner: Sir Thistledown.” “She is a lovely chair,” says Tansel. “I hope that he is kind to her.” A footstool puts its head on your knee and looks up at you. You understand that it is almost lunch time, and you leave.",
          "Tansel rummages in a box and comes up with a slip of paper with tooth marks in it. “In at dusk, out at dawn. One chair, near hind leg. Owner, Sir Thistledown.” “She's a sweetheart, that one,” says Tansel. “I do hope he's kind to her.” A footstool lays its head on your knee and looks up at you. You gather that it's nearly lunch time, and you leave."],
        fail: "“Sorry, WHAT?” says Tansel, who is under a bench. “Say it again! No, not you, Bruno!”" },
      { type: "read", at: "mirror_tarn", title: "The law about lies", prop: "mural", go: "Read the law at the Tarn of Plain Answers",
        text: [`The laws of the court are cut into the stones around the lake. You find the one that you need:

“NOBODY WHO WAS BORN IN THIS COURT CAN SAY A THING THAT IS FALSE.
They CAN say a thing that is true, and hope that you misunderstand it.
Therefore, traveller, don't ask if it is true. Ask what it MEANS.”

You read it again. So a real fairy never lies. But a real fairy will try to make you believe something wrong, using only true words.

And if somebody says something FALSE, just false, like a normal person…`,
        `The laws of the court are cut into the stones around the lake. After a while you find the right one.

“No one who is born in this Court is able to say anything false. However, they may say something true, and hope that you will understand it in the wrong way. So do not ask if a thing is true. Ask what it really means.”

You read it again. So a real fairy will happily confuse you, but only with true words.

That means that if one of the thirteen says a simple, ordinary lie, like the lies that people tell in a tavern, that one is not a fairy.`,
          `The laws of the court are carved round the edge of the water. It takes you a while to find the right stone.

“No one born to this Court is able to utter a falsehood. They may, however, utter a truth, and trust that you will take it the wrong way. Ask not, therefore, whether a thing be so. Ask what it amounts to.”

You go through it a second time. A real fairy, then, will mislead you with the greatest of pleasure, but only ever by means of the truth.

Which means that if one of the thirteen should happen to come out with a plain ordinary lie, of the kind you'd hear in any pub…`],
        question: "How will you recognise the extra guest?",
        choices: [
          { text: "The extra guest is the one who says something false.", ok: true, result: "The real ones can't. They can only say strange, careful, true things. So you must listen to each of them and ask: could this be true in some odd way? If it can't, you have your guest. The three of them are trying on clothes for tonight, at the Moth Wardrobe." },
          { text: "The extra guest is the one who sounds strange.", ok: false, result: "They ALL sound strange. That's how they hide things without lying! The real ones say odd, true sentences. The guest is the only one who can say something simply FALSE. The three of them are trying on clothes for tonight, at the Moth Wardrobe." },
          { text: "The extra guest is the one who is most polite.", ok: false, result: "Then you could arrest the ducks. No: the real ones can't say anything false, only odd, careful, true sentences. The guest is the only one who CAN say something false. The three of them are trying on clothes for tonight, at the Moth Wardrobe." },
        ] },
      { type: "read", at: "moth_wardrobe", title: "Three answers", prop: "ui_match", go: "Listen to the three nobles at the Moth Wardrobe",
        text: [`You bow three times, and you ask each of them where they were on the night of the storm.

LORD LINDEN FALLOW, very fast: “NOBODY SAW ME GO OUT.”
DAME RUE, who is yawning: “Leave the hall? I WOULDN'T DREAM OF IT.” (A moth tells you quietly that fairies never dream.)
SIR THISTLEDOWN, with a nice smile: “I SAT IN MY OWN CHAIR ALL NIGHT.”

You have a piece of paper in your pocket, with tooth marks.`,
        `You bow politely three times and ask each of the three, just as a formality, where they were on the night of the storm.

“Nobody saw me go out,” says Lord Linden Fallow, a bit too quickly.

“Leave the hall? In that weather? I would not dream of it,” says Dame Rue, and she hides a yawn. (A moth says in your ear: “Fairies don't dream, you know. None of them do.”)

“I sat in my own chair all night long,” says Sir Thistledown, with the nicest smile of the three.

In your pocket there is a piece of paper with tooth marks on it.`,
          `You make your best bow, three times over, and ask each of them, purely as a matter of form, where they'd been on the night of the storm.

“Nobody saw me go out,” says Lord Linden Fallow, rather quickly.

“Leave the hall? In that weather? I wouldn't dream of it,” says Dame Rue, and she stifles a yawn. (“They don't, you know,” remarks a moth in your ear. “Dream. None of them do.”)

“I sat in my own chair the whole night long,” says Sir Thistledown, with the pleasantest smile of the three.

In your pocket there's a slip of paper with tooth marks in it.`],
        question: "Who has said something FALSE?",
        choices: [
          { text: "Sir Thistledown.", ok: true, result: "His chair was in the workshop all night, with a broken leg. It isn't a trick, and it isn't a double meaning. It is just a lie, a warm, clumsy, human lie. Fallow did go out, and nobody saw him: true. Dame Rue wouldn't DREAM of it: true, because she can't. You ask for a private word in the Russet Hall." },
          { text: "Lord Linden Fallow.", ok: false, result: "He did go out, and nobody SAW him: the words are true! He's hiding something, probably a lady with a boat. But Sir Thistledown's chair was in the workshop ALL NIGHT. He can't have sat in it. That is a plain, human lie. You ask him for a private word in the Russet Hall." },
          { text: "Dame Rue.", ok: false, result: "She wouldn't DREAM of it, because fairies don't dream: the words are true! She just doesn't want to say where she was. But Sir Thistledown's chair was in the workshop ALL NIGHT. He can't have sat in it. That is a plain, human lie. You ask him for a private word in the Russet Hall." },
        ] },
      { type: "choose", at: "russet_hall", save: "guest", go: "Give your answer in the Russet Hall", npc: NESSA,
        text: [`Behind a curtain Sir Thistledown takes off his moustache. Under it there is a young woman with ink on her fingers.

“Nessa Fairlight,” she whispers. “I'm a clerk. I came in with the storm to find the contract of the forest. My village lent it to them, you know, ‘until the last leaf falls’. That was three hundred years ago! Leaves FALL here all day long. So why doesn't it ever end? I've found the contract. I only need a few more days to copy it.”

Outside, the Queen has started to tap her foot.

“They can't lie,” says Nessa. “But YOU can. Or you could do what they do.”`,
        `Behind a curtain, Sir Thistledown takes off his moustache and becomes a young woman with ink on her fingers.

“My name is Nessa Fairlight,” she says very quietly. “I am a clerk, which means that I write and copy documents. I came in during the storm, under a big hat. You see, this forest was only lent to the fairies. My village lent it to them ‘until the last leaf falls’. That was three hundred years ago! Leaves fall here all day, so why has it never ended? I have found the contract. I only need a few more days to copy it.”

Outside in the hall, the Queen is tapping her foot.

“Fairies can't lie,” says Nessa. “You can. But if I were you, I would do it their way.”`,
          `Behind a curtain Sir Thistledown peels off his moustache, and turns into a young woman with inky fingers.

“Nessa Fairlight,” she whispers. “I'm a clerk. I came in with the storm, under a hat. This forest was only ever lent to them, you see. My village lent it: ‘until the last leaf falls’. That was three hundred years ago! And leaves come down here from morning till night. So why's it never over? Well, I've found the contract. All I need's a few more days to get it copied.”

Out in the hall a royal foot has begun to tap.

“They can't tell a lie,” says Nessa. “You could. Though in your place I'd do it their way.”`],
        question: "The Queen asks: “Well? Is one of my nobles not what he seems?”",
        choices: [
          { id: "cover", text: "“Majesty, I've never met a nobleman who was.”", result: "It is perfectly true. The Queen looks at her nobles, one after another, and each of them finds something interesting on the ceiling. Then she laughs. “Bring another chair,” she says. Nessa Fairlight sits down very carefully. That night she pushes a pile of paper under your door: her copy of the contract, all nine clauses.", gift: { items: ["scroll"] } },
          { id: "reveal", text: "“Yes. Sir Thistledown is a clerk called Nessa.”", result: "Nobody shouts: they are far too polite. Two knights take her by the arms and thank her for coming. She will have a lovely room, says the Queen, with a view, and with no handle on the inside. The contract goes back in its box. You are paid at once, and very well. “So REFRESHING,” says the Queen, “to meet somebody who just says things.”", gift: { shards: 9 } },
        ] },
    ],
    epilogueOn: "guest",
    epilogue: { cover: "There are thirteen chairs in the Russet Hall. The new one is a little nervous, but it is eating well.", reveal: "There are twelve chairs in the Russet Hall, and twelve nobles. In a small room with a view, somebody is counting leaves." },
    reward: { xp: 225, shards: 10, items: ["scroll", "amulet"], piece: "russet_cuffs", best: ["potion"] },
  },

  m12_4: {
    code: "M12-4", bestAt: 7, title: "The Promise That Would Not Hold", kind: "The one who never pays", minutes: 16, after: ["m12_1", "m12_2", "m12_3"],
    about: "Somebody breaks promises every day, and the law can't touch him. Find out why.",
    intro: [`Hunter,

In the forest of the Russet Court, a person who breaks a promise becomes a tree. It is a hard law, but it was the same for everybody.

Not any more. This month eleven people have grown roots, and all of them say the same thing: “I didn't promise anything!” They can't all be lying. In that place it is quite difficult.

At the same time, promises are being broken every day. Somebody says “I will”, and he doesn't, and nothing happens to him at all.

It is as if one person ate, and another person got fat.

Find out who he is and how he does it. Then find the words of a promise that he can't break. You'll have to choose them very carefully.`,
      `Hunter,

You know the rule of the fairy court: if you break your promise, you grow roots. It is a hard rule, but at least it was the same for everybody.

Not any more. This month eleven people have turned into trees, and all of them said the same thing while they could still speak: that they had never promised anything. They can't all have been lying, because it is not easy to lie there.

Meanwhile somebody is making promises everywhere and breaking them, and not one root has grown on him.

It is as if one man drank all the wine and another man had the headache.

I want to know who it is and how he does it. After that, you must think of a promise that he cannot escape from. Choose the words very carefully.`,
          `Hunter,

You know the rule in the Russet Court: break your word, and you put down roots. It's a harsh one, but it always had the merit of applying to everybody.

That seems to be over. This month alone eleven people have turned to wood, and every one has said the same, for as long as they could still say anything: that they'd never promised a thing. They can hardly all have been lying. It isn't easy to, there.

Meanwhile somebody's going about giving his word right and left and not keeping it, and there's not so much as a twig on him.

It's as if one man did the drinking and another had the headache.

I'd like to know who it is, and how it's done. And after that you'd better think of a promise that he can't wriggle out of. You'll want to choose the words with some care.`],
    steps: [
      { type: "read", at: "rooted_avenue", flag: "trees", title: "What the trees remember", npc: { name: "The oldest tree", sprite: "npc_oak" }, go: "Speak to the trees in the Avenue of the Rooted",
        text: [`Eleven new trees. You go from one to another, and you ask the same question. They all remember the same thing.

“An old man asked me for my name,” says a birch. “Just for a moment, he said. To write a list.”
“He was so nice,” says a beech. “I never saw his face.”

Then the oldest tree speaks:

“Listen, little one. When somebody here says ‘You have my word’, don't say YES: then you have believed him, and the roots have you. Don't say NO: that is an insult, and the roots have you too. We say: ‘HOW KIND OF YOU TO SAY SO.’ It isn't an answer. It only sounds like one.

“I learnt it one day too late.”`,
        `There are eleven new trees. You walk along the line and ask each one the same question, and they all give the same answer.

“An old man wanted to borrow my name,” says a birch. “Only for a moment, he said, to write a list.” “He was very nice,” says a beech. “But it is strange: I can't remember his face.”

The oldest tree explains it to you.

“When somebody here tells you ‘You have my word’,” it says, “you must not say yes. That means that you believe him, and then the roots will catch you. You must not say no either, because that is an insult, and they will catch you too. You say: ‘How kind of you to say so.’ It is not an answer. It only sounds like one.” The old wood creaks. “Somebody explained this to me one day too late,” it says.`,
          `There are eleven new ones. You work your way along the row, asking each the same thing, and get the same reply.

“There was an old man, wanted to borrow my name,” says a birch. “Only for a second, he said, for a list.” “Charming fellow,” says a beech. “It's odd, though. I couldn't tell you a thing about his face.”

It's the oldest of them who takes the trouble to explain.

“When somebody in this place tells you that you have his word,” it says, “you don't say yes. That's believing him, and the roots will have you for it. Nor do you say no. That's an insult, and they'll have you for that. What you say is, ‘How kind of you to say so.’ It isn't an answer, you'll notice. It merely sounds like one.” There's a long creak. “I had it explained to me the day after,” it says.`],
        question: "Somebody says: “You have my word.” What do you answer?",
        choices: [
          { text: "“How kind of you to say so.”", ok: true, result: "The trees move their leaves: it is applause. A small root that was looking at your boot goes away, disappointed. So he borrows people's names, and he promises with them. But where does he keep them? You know a goblin who writes everything down." },
          { text: "“Thank you, I believe you.”", ok: false, result: "Something takes you by the ankle. It needs four trees and a goat to get you out. “We told you!” they say. You can come back and practise. So he borrows people's names, and he promises with them. But where does he keep them? You know a goblin who writes everything down." },
          { text: "“No, I haven't.”", ok: false, result: "It is an insult, and something takes you by BOTH ankles. It needs four trees and a goat to get you out. You can come back and practise. So he borrows people's names, and he promises with them. But where does he keep them? You know a goblin who writes everything down." },
        ] },
      { type: "fight", at: "halfpenny_market", foes: [usurer], go: "Look at the goblin's books at Halfpenny Market", text: "Ninepence is at lunch. A hobgoblin with a gold tooth is sitting on the account book. “You may look,” he says. “It costs interest.” How much? He opens his mouth and shows you. He takes it in fingers, a little every month.", won: "He leaves the tooth as a deposit. In the book there is a page with only one client. He has no name, only a drawing of a broom. Under it there are four hundred and six borrowed names, and next to each one, the same word: “RETURNED.” And then, in small letters: “used once.”" },
      { type: "read", at: "chairmenders_hollow", title: "What the broom leaves behind", prop: "ui_match", go: "Follow the man with the broom through the Chairmender's Hollow",
        text: [`Somebody has swept the workshop this morning. The leaves are in a perfect heap. You put your hand in it.

Brown leaves. Red leaves. Yellow leaves. And three that are GREEN: hard, shiny, with a point at each corner. You have a drop of blood on your finger.

You think. In this forest it has been autumn for three hundred years. Nothing here is green, except the apple trees, and they are magic.

“He's always so nice,” says the apprentice. “He promised that he'd give everything back when his last leaf falls. He says it to everybody.”

Which tree has hard, green leaves with points, and never loses them?`,
        `The workshop has been swept very carefully, and the leaves are in a tidy pile. You put your hand inside.

Most of the leaves are brown, red or yellow. But three of them are green, shiny and hard, with a sharp point at each corner. There is a drop of blood on your finger.

It has been autumn here for three hundred years. Except in the orchard, there is not a single green leaf.

“Oh, the man with the broom is a lovely old man,” says Tansel. “He told me that he will give everything back on the day when his last leaf falls. He says that to everybody.”

You suck your finger. A tree with green, sharp leaves. When do those leaves fall?`,
          `The workshop's been swept, very thoroughly, and the leaves have been left in a neat heap. You plunge your hand in.

Brown, russet, yellow. And then three that aren't. They're green, and glossy, and stiff, with a spike at every corner. There's a bead of blood on your fingertip.

It's been autumn here for three hundred years. Apart from the orchard, which hardly counts, there isn't a green leaf in the place.

“Oh, he's a lovely old boy,” says the apprentice. “He told me he'll be giving everything back the day his last leaf comes down. He says that to everyone.”

You stand there sucking your finger. A tree with green, spiky leaves. You try to remember when it is that they drop.`],
        question: "When will his last leaf fall?",
        choices: [
          { text: "Never. He is a holly: holly is evergreen.", ok: true, result: "It is a beautiful promise. Every word of it is true, and it will never happen. He isn't one of the autumn people at all. He has only dressed like them. So you need a promise with no holes, and there is one place where the exact words are written on stone." },
          { text: "In winter, like the others.", ok: false, result: "Not this one. Hard, green, with points: it's HOLLY. It stays green all winter, and that is why people cut it at the midwinter feast. “When my last leaf falls” means NEVER! So you need a promise with no holes, and there is one place where the exact words are written on stone." },
          { text: "It has already fallen: here it is.", ok: false, result: "He has plenty more. Hard, green, with points: it's HOLLY, and holly is never bare. “When my last leaf falls” means NEVER! So you need a promise with no holes, and there is one place where the exact words are written on stone." },
        ] },
      { type: "read", at: "mirror_tarn", flag: "oath", title: "The words of the last deal", prop: "mural", go: "Choose your words at the Tarn of Plain Answers",
        text: [`Under the water, on the oldest stone, there is a law that everybody has forgotten:

“A PROMISE BELONGS TO THE NAME THAT MADE IT.
If the name was borrowed, the OWNER of the name will pay.
Only one form of words prevents this. The person who swears must say:
‘IN MY OWN NAME, AND IN NO OTHER.’
If those words are missing, look for the hole.”

You take out your charcoal stick and write three versions. The lake is very still. When a sentence has a hole in it, a small ring appears on the water.`,
        `The oldest stone is under the water, and it looks as if nobody has read it for a very long time.

“A promise belongs to the name in which it is made. If that name is borrowed, the person who lent it must pay. There is only one way to stop this. The person who promises must say: ‘In my own name, and in no other.’ If those words are not there, look for the hole.”

You take a charcoal stick and write three possible promises. The lake is an excellent teacher: if you read it a sentence with a hole in it, a small circle moves across the water.`,
          `The oldest stone lies under the surface, and it doesn't look as though anybody's read it for a very long time.

“A promise belongs to the name in which it is made. Should that name be borrowed, then he that lent it shall pay. Against this there is but one form of words. Let him that swears say, ‘In my own name, and in no other.’ Where those words are wanting, look for the hole.”

You get out a charcoal stick and draft three versions. The tarn, you discover, is an excellent editor. Read it a sentence with a hole in it, and a small ring spreads out across the water.`],
        question: "Which version leaves the water completely still?",
        choices: [
          { text: "“I will do it today, in my own name, and in no other.”", ok: true, result: "Not a ring. Not a breath. You read it three times, to be sure, and you put it in your left pocket, over your heart. Now you need the man with the broom. At the end of the day a sweeper has to take the leaves somewhere." },
          { text: "“I will do it, I give you my word.”", ok: false, result: "Rings everywhere! WHEN will he do it? And whose word is it? The lake wins. You run out of paper, and it is getting dark. You can come back and find the right one. Now you need the man with the broom. At the end of the day a sweeper has to take the leaves somewhere." },
          { text: "“I will do it in my name when I can.”", ok: false, result: "“When I can”! The biggest ring of the evening. And “my name” could be any name that is his for a day. You run out of paper, and it is getting dark. You can come back and find the right one. Now you need the man with the broom. At the end of the day a sweeper has to take the leaves somewhere." },
        ] },
      { type: "choose", at: "leafmould_deeps", go: "Look into the Leafmould Deeps", title: "The tidiest place in the forest", prop: "shrine",
        text: [`It is a hole as deep as a church, and it is full of leaves. Three hundred autumns. They lie in lines, brown, red, yellow, as straight as the lines in a book.

An old man is sweeping them. You have seen him before. You are almost sure that you have seen him many times. He was at the gate. He was in the hall, behind the Queen, that evening. He was in the market. And each time you forgot him before he had finished saying good luck.

A leaf falls off his coat. He picks it up, and he pins it on again.

Under it, for a second, something was green.`,
        `It is as deep as a church is tall, and it is full of leaves from three hundred autumns, all in straight lines of brown, red and yellow.

An old man is down there, sweeping. You know him. You realise that you have known him all the time. He was at the gate. He was in the market, and he was behind the Queen's chair. He has wished you good luck six times, and each time you forgot him before he finished speaking.

A brown leaf falls from his sleeve. He picks it up calmly and puts it back in its place.

For a moment, in the place where the leaf was, you saw something green.`,
          `It's as deep as a church, and it's full of leaves: three hundred autumns' worth, laid out in rows, brown and red and yellow, as neat as print.

There's an old man down there, sweeping. You know him. It comes to you that you've known him all along. He was at the gate. He was in the market, and behind the Queen's chair that evening; he's wished you luck half a dozen times, and each time he'd gone out of your head before he got to the end of it.

A brown leaf comes loose from his sleeve. He stoops for it, without hurrying, and pins it back in its place.

For an instant, where it had been, there was something green.`],
        question: "You have found him. What now?",
        choices: [
          { text: "“Good evening. I only wanted to know your name.”", result: "The broom stops. “Which one?” says the old man, and he smiles so kindly that you almost say goodnight. You walk backwards up the path, and you write “HOLLY” on your hand, so that you can't forget him again. Get ready, and come back when you feel strong enough." },
          { text: "Say nothing, and remember him.", result: "It is harder than it sounds. All the way up the path you say it to yourself: old, broom, green. Old, broom, green. At the top, a squirrel asks what you were doing down there, and for one terrible second you don't know. Get ready, and come back when you feel strong enough." },
        ] },
    ],
    reward: { xp: 305, shards: 16, items: ["potion", "aegis"], piece: "russet_letter", best: ["amulet"] },
  },

  // Solo toca cuando la última misión ha dejado algo pendiente en la hondonada.
  m12_5: {
    code: "M12-X", hunt: true, title: "In No Other Name", kind: "Boss hunt", minutes: 15, after: ["m12_4"], bestAt: 9,
    about: "Go back to the Leafmould Deeps and make him keep his word.",
    intro: [`Hunter,

You have written something on your hand. If you can still read it, you know who is breaking the promises in the Russet Court, and where he sweeps.

There is nothing to find out this time. Go from the gate to the Leafmould Deeps, and go in when you are ready.

If something was missing the last time, you can still look for it on the way. When you arrive, you will see a list of what helps you and what you don't have.

Take potions. Good luck. (I'm sure that somebody else will say it too.)`,
      `Hunter,

There should be some words written on your hand. If you can still read them, you know who never keeps his promises in the fairy forest, and where he sweeps.

There is nothing else to discover. Walk from the gate to the Leafmould Deeps, the deep hole of leaves, and go in when you feel ready.

If there was something that you didn't manage to do last time, you can still do it on the way. When you arrive, you will see a list of the things that will help you and the things that you don't have.

Take some potions with you. And good luck, although I am probably not the first one who says it to you.`,
          `Hunter,

There ought to be something written on your hand. Assuming that you can still make it out, you know who it is that never keeps his word in the Russet Court, and where he does his sweeping.

There's nothing left to find out. Make your way from the gate to the Leafmould Deeps, and go in when you feel ready.

If there was anything you had to do without last time, it's still out there and worth a detour. When you arrive you'll see a list of what you have on your side and what you're missing.

Take potions. And good luck, though I dare say I'm not the first to wish it to you.`],
    steps: [{ type: "lair", at: "leafmould_deeps", go: "Go to the Leafmould Deeps and make him keep his word" }],
    reward: { xp: 270, shards: 15, items: ["potion", "amulet"] },
  },
};

// Sucesos de los puntos del bosque. Acertar da el premio; fallar cuesta algo de vida.
export const RUSSET_EVENTS = [
  { title: "Do you mind?", npc: "npc_quince", prize: { shards: 3 },
    text: ["A fairy points to the place next to you on the bench. “Do you mind if I sit down?” she asks. You would like her to sit down.",
      "A fairy points at the empty half of your bench. “Would you mind very much if I sat down?” she asks. You don't mind at all, and you would like some company.",
          "A fairy nods at the empty half of your bench. “Would you mind terribly if I sat down?” she says. You wouldn't. You'd be glad of the company."],
    question: "What do you answer?",
    choices: [{ text: "“No, not at all.”", ok: true, result: "She sits down. “You'd be surprised,” she says, “how many people say yes and smile.” She gives you three shards that she has found inside the bench." },
      { text: "“Yes, of course!”", ok: false, result: "“Oh,” she says. “You DO mind.” She goes away. On her way she turns the bench into a very small hedgehog." },
      { text: "“I don't care.”", ok: false, result: "She freezes. So does the bench, and so do your trousers. “I don't mind” would have been better." }] },
  { title: "The generous stranger", prop: "gold", prize: { items: ["potion"] },
    text: ["A notice on a tree: “FREE POTION. You may take it if you can carry it without your hands.” The potion is hanging from a branch, on a ribbon.",
      "A potion is hanging from a branch, tied with a ribbon. Next to it there is a sign: “Free for anybody who can take it away without using their hands.”",
          "There's a potion dangling from a branch by a ribbon, and beside it a notice: “Free to anybody who can carry it off without using their hands.”"],
    question: "What do you do?",
    choices: [{ text: "Put the ribbon round your neck.", ok: true, result: "You put your head through the ribbon, and you walk away with the potion round your neck, like a cow with a bell. Behind the tree somebody says “Hm!” in a pleased voice." },
      { text: "Take it quickly with one hand.", ok: false, result: "The notice said “hands”, but the tree isn't interested in grammar. It hits you with a branch." },
      { text: "Take it with your teeth.", ok: false, result: "A very good idea, but the ribbon has a taste of soap, and you fall over a root." }] },
  { title: "A duel about nothing", npc: "npc_tam", prize: { items: ["scroll"] },
    text: ["A small knight jumps in front of you. “Sir Bristle says that you LOOKED at him!” he shouts. “Are you going to fight, or are you going to apologise?” He hopes that it is the first thing.",
      "A very small knight jumps onto the path. “You LOOKED at me!” he shouts. “So? Will you fight or will you say sorry?” It is very clear which one he wants.",
          "A very small knight leaps out into the path. “You LOOKED at me!” he cries. “Well? Will you fight, or will you apologise?” It's perfectly clear which he's hoping for."],
    question: "What do you say?",
    choices: [{ text: "“I'm sorry. I couldn't help noticing your helmet.”", ok: true, result: "He goes red with pleasure. “My mother made it,” he says. He walks with you as far as the corner, and at the corner he gives you a scroll and asks you not to tell the others." },
      { text: "“I'm sorry that you are so small.”", ok: false, result: "It is an apology, more or less. He is small, but he is exactly as tall as your knee." },
      { text: "“I didn't look at you. I didn't see you.”", ok: false, result: "It is the worst thing that anybody has ever said to him. He bites." }] },
  { title: "The honest signpost", prop: "grave_sign", prize: { shards: 3 },
    text: ["A sign with two arms says: “LEFT: nobody has ever come back to complain. RIGHT: a lot of complaints about the soup.”",
      "There is a signpost with two arms. “Left: nobody has ever complained,” says one. “Right: many complaints about the soup,” says the other.",
          "It's a signpost with two arms. “Left: we have never had a single complaint,” says one. “Right: frequent complaints about the soup,” says the other."],
    question: "Which way do you go?",
    choices: [{ text: "Right.", ok: true, result: "The people who complain are alive. The soup is really terrible, but the cook is so happy to have a guest that she gives you three shards to finish it." },
      { text: "Left.", ok: false, result: "Nobody complains, because nobody comes back. You are the first, and you have a few complaints." },
      { text: "Wait for somebody to ask.", ok: false, result: "You wait for an hour. A leaf falls on your head. It isn't a heavy leaf, but it brings its branch." }] },
];
