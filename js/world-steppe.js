// Zona 7: The Long Grass of Tarn Ovoy (sin DOM). El formato está explicado en world-data.js.
// Un texto puede ser una frase o dos versiones: [fácil (A1-B1), completa (B2-C2)]. Las opciones escritas de las charlas también: { easy, full }.

const MAELIS = {
  name: "Maelis Orrun, chief of the Orrun", sprite: "npc_maelis",
  persona: "Chief of the Orrun, the horse breeders with the blue tents. Proud, loud, fair and fond of insults. She writes nothing down: an agreement is said aloud. She gives the player a message for the other chief about Quarrel Ford: her horses must drink there every day; she will not pay one shard; and she promises that no Orrun rider will carry a weapon there. She adds that Tavhai hawks are chickens with a good tailor. She wants her words repeated in reported speech, and corrects a verb that does not change.",
};
const CORVA = {
  name: "Corva Tavhai, chief of the Tavhai", sprite: "npc_corva",
  persona: "Chief of the Tavhai, the falconers of the red fort. Quiet and exact. She has not spoken to Maelis Orrun for eleven years. She wants to know exactly what Maelis said. Her problem: horses frighten her hawks, which hunt at dawn. If the player tells her that herders of both clans have secretly shared the ford for years, taking turns, she is surprised and accepts the same arrangement. She promises only if the offer is clear, for example that the horses drink in the afternoon.",
};
const MARO = {
  name: "Maro Tesk, horse breeder", sprite: "npc_maro",
  persona: "The best horse breeder of the Orrun. Cheerful, talks to horses more politely than to people. He is ready to lend the player his mare Biscuit for the Long Ride, if he believes that the player will look after her. The winner may ask any chief for one promise; the player wants a safe road for forty families who are trapped between the two clans. The mare is fast but hates drums. His daughter rode the whole course yesterday and told him not to take the left path in the gully, because the rain had broken it. He heard that from her directly.",
};
const TAM = {
  name: "Wick, the stable boy", sprite: "npc_wick",
  persona: "Twelve-year-old stable boy at Fourwinds Post, afraid of being blamed. Four days ago the messenger Ilka Renn left with the words that renew the truce. She meant to take the ford road, but somebody gave her a note, and she said the Tavhai had moved camp and she had to go another way. She asked him to keep her dinner warm. Two nights later her horse came back alone with white hooves. He tasted it: salt, and the ford road has none. Nobody asked him, so he told nobody. He answers exactly what he is asked.",
};
const SEFA = { name: "Sefa Morrun, Voice of the Truce", sprite: "npc_sefa" };
const BRASK = {
  name: "Sergeant Holl, hireling", sprite: "npc_holl",
  persona: "Old sergeant of the mercenaries in Hireling Row. Tired, sarcastic, honest when he is off duty. Half of his soldiers took work from somebody new a month ago. The orders come only at night, from a dark stable; nobody has been allowed to see who speaks. The voice told them to burn the barns of both clans, never to touch the gold, and to leave the horses' doors open. The pay is old war gold. The meeting place is the old Palisade of Nine Gates. He refused the work because the voice said that a promise is only noise, and he didn't like that. He answers exactly what he is asked.",
};

// ---------------------------------------------------------------- semijefes y boss
export const VOLE = { name: "Captain Hadric Vole, the Man of Both Flags", sprite: "boss_vole", trait: "armoured" };
export const LONGTOOTH = { name: "Old Mother Longtooth", sprite: "boss_longtooth", trait: "fierce" };
const OATBREAKER = {
  name: "The Oatbreaker", sprite: "boss_oatbreaker", hp: 355, atk: 27,
  phases: [{ at: 1, shell: 0.55 }, { at: 0.67, flood: 0.08, text: "The empty armour falls from its back, and the horse begins to speak. “THEY SAID THAT WE WOULD BE FREE. THEY SAID THAT THE GRASS WAS OURS.” Every sentence burns.", dry: "The empty armour falls from its back, and the horse begins to speak. But you know those promises by heart, and you say each one before it does. The words stay cold." }, { at: 0.34 }],
  floodText: "The broken promises burn around you", stunText: "Forty drums start all together outside the walls. The great horse stops and lifts its head.",
  rage: { at: 0.34, topics: [], text: "The last ropes on its neck catch fire. “YOU ALL SAID IT,” it says, very quietly, and then it charges." },
  finishers: ["reported speech with said that (they said that they would…)", "told + a person (they told us that…)", "promised to or refused to + verb"],
  mood: { sefa: { tell: { hp: 0.9 }, hush: { atk: 0.9 } } },
};

const FOES = {
  knight: ["Oathbreaker Knight", "oathbreaker_knight", "armoured"], hireling: ["Hireling Swordsman", "hireling_sword"], worg: ["Steppe Worg", "steppe_worg", "fierce"], centaur: ["Centaur Raider", "centaur_raider", "fierce"],
  necro: ["Battlefield Necrophage", "necrophage", "leech"], wyvern: ["Crag Wyvern", "crag_wyvern", "fierce"], minotaur: ["Warpath Minotaur", "war_minotaur", "tough"], orc: ["Grey Orc Berserker", "grey_orc", "fierce"],
  bearer: ["Fallen Standard-Bearer", "standard_bearer"], yaktaur: ["Yaktaur Marauder", "yaktaur", "tough"],
};
const { knight, hireling, worg, centaur, necro, wyvern, minotaur, orc, bearer, yaktaur } = FOES;

export const STEPPE = {
  name: "The Long Grass of Tarn Ovoy", dungeon: "library", level: 8, map: "img/world-steppe.png", theme: "wild", start: "fourwinds_post",
  intro: "A sea of golden grass where nobody writes their agreements: they swear them aloud, and messengers repeat them word for word. The truce between the two clans ends this season, and somebody is attacking them both.",
  points: {
    fourwinds_post: { name: "Fourwinds Post", icon: "ui_home", x: 45.8, y: 93.4, text: "A post where messengers change horses. The sign has four arms, and all of them say “Far”." },
    orrun_camp: { name: "The Orrun Summer Camp", icon: "door", x: 14.8, y: 78.5, text: "Blue tents, two hundred horses and a lot of shouting. It is friendly shouting, mostly.",
      later: [["last", "keep", "Blue tents, a lot of shouting, and no fences at all. The horses come when they want to. They usually want to."]] },
    tavhai_fort: { name: "The Tavhai Timber Fort", icon: "door", x: 15, y: 30, text: "A red fort with an owl on each tower. People speak quietly here, because the hawks are listening." },
    oath_ring: { name: "The Oath Ring", icon: "shrine", x: 45.8, y: 48.8, daily: true, foes: [bearer], text: "A circle of carved posts. What you say inside it is true for ever, so people don't say much.",
      later: [["sefa", "tell", "A circle of carved posts. There is a new one, and it isn't as pretty as the others. It says exactly what happened."]] },
    quarrel_ford: { name: "Quarrel Ford", icon: "ui_mistakes", x: 11.7, y: 57.5, daily: true, foes: [minotaur, bearer], text: "The only shallow water for two days in any direction. Both clans say that it is theirs. The water has not given its opinion.",
      later: [["words", "exact", "The only shallow water for two days. The horses drink in the afternoon, the hawks hunt at dawn, and the herders don't have to hide any more."]] },
    drumhill: { name: "Drumhill", icon: "ui_mistakes", x: 78, y: 77, daily: true, foes: [orc, hireling], text: "A round hill with drums as big as houses. The Long Ride starts and ends here." },
    wolfcut_gully: { name: "Wolfcut Gully", icon: "ui_mistakes", x: 67.5, y: 51.5, daily: true, foes: [worg, centaur], text: "A narrow valley of grey stone. Whatever you say here comes back to you a little different." },
    burnt_stockade: { name: "The Burnt Stockade", icon: "fire0", x: 88, y: 58.6, daily: true, foes: [necro, knight], text: "A black wooden ring that was a fort last month. It still smells of smoke." },
    hireling_row: { name: "Hireling Row", icon: "ui_mistakes", x: 66, y: 28.5, daily: true, foes: [hireling, knight], text: "Brown tents in two straight lines. Soldiers without a war live here, and they are looking for one." },
    white_pan: { name: "The White Pan", icon: "ui_mistakes", x: 89.8, y: 29.5, daily: true, foes: [necro, orc], text: "A lake of dry salt, so white that it hurts your eyes. The crust breaks if you stand still." },
    eagle_crags: { name: "Eagle Crags", icon: "ui_mistakes", x: 90, y: 10, daily: true, foes: [wyvern], text: "Grey rocks where the falconers bring up their birds. You can see the whole steppe, if the wind lets you stand." },
    nine_gates: { name: "The Palisade of Nine Gates", icon: "gate_red", x: 47, y: 9.5, lair: true, text: "A fortress from the old war. It has nine gates, and for twenty years they have all been closed.",
      later: [["last", "keep", "A fortress from the old war. All nine gates are open, and the grass has gone in to have a look."], ["last", "leave", "A fortress from the old war, empty and quiet. At night the wind makes a noise in it like hooves going away."]] },
    grass_fork: { name: "The Rider's Stone", x: 44.5, y: 69, fork: true, text: "A flat stone where riders say goodbye. Everybody has told somebody here that they would be back soon." },
  },
  // Caminos: [de, a, puntos pequeños entre medias, trazado en píxeles del mapa de 384x512]. tools/paint_roads.py pinta los que no venían en el dibujo.
  roads: [
    ["fourwinds_post", "orrun_camp", 1, [[140, 452], [84, 462]]], ["fourwinds_post", "grass_fork", 0, [[184, 414]]], ["fourwinds_post", "drumhill", 1, [[246, 452]]],
    ["orrun_camp", "quarrel_ford", 0], ["orrun_camp", "grass_fork", 1, [[116, 372]]], ["quarrel_ford", "grass_fork", 1, [[92, 298], [130, 304], [152, 326]]], ["quarrel_ford", "tavhai_fort", 0, [[94, 262], [72, 226], [56, 194]]],
    ["grass_fork", "oath_ring", 0], ["grass_fork", "wolfcut_gully", 1, [[206, 324], [246, 304]]], ["drumhill", "burnt_stockade", 0], ["drumhill", "wolfcut_gully", 0, [[250, 366], [236, 330]]], ["burnt_stockade", "wolfcut_gully", 0],
    ["wolfcut_gully", "white_pan", 1, [[284, 236], [318, 200]]], ["wolfcut_gully", "hireling_row", 1], ["wolfcut_gully", "oath_ring", 0], ["oath_ring", "tavhai_fort", 1, [[116, 234]]], ["oath_ring", "nine_gates", 1, [[188, 160], [184, 92]]],
    ["hireling_row", "nine_gates", 1, [[222, 96]]], ["hireling_row", "white_pan", 0], ["hireling_row", "eagle_crags", 0, [[300, 92]]], ["eagle_crags", "white_pan", 0],
  ],
  quests: ["m07_1", "m07_2", "m07_3", "m07_4", "m07_5"],
  elites: [
    { ...VOLE, at: "hireling_row", text: "A captain is having his boots cleaned. One half of his armour is blue and the other half is red, and he has a flag for each side. He says that he has been told to stop you. He also says that he could be told something else, for money, and that he would then stop somebody else. You can walk past, or you can explain what you think of him." },
    { ...LONGTOOTH, at: "wolfcut_gully", text: "A white wolf is sitting in the middle of the valley. She is as big as a pony, she has one enormous tooth, and she is much older than the truce. She isn't hungry. She is only curious to see if you will run. You can step back slowly, or not." },
  ],
  lair: { at: "nine_gates", after: "m07_4", foe: OATBREAKER, power: 1.3, go: "Go in through the ninth gate",
    pending: "Somebody is still giving orders at",
    text: "The ninth gate opens without a hand on it. In the yard there is a black horse as big as a barn, with fire where its mane should be. On its back, tied with rope, sits a suit of armour with nobody inside.",
    warning: "This fight is much harder than anything else on the steppe, and almost nobody wins the first time. If you fall, you wake up in Vell.",
    prep: {
      strap: { effect: "shell", at: "burnt_stockade", yes: "You know which strap holds its armour. One cut, and it falls off.", no: "Iron plates cover it from head to tail. At the Burnt Stockade there was something about a strap.", again: "Search the ashes again", text: "The burnt order is still lying between the black posts. You read it once more, slowly.", won: "The left one, under the belly, and never the right one. You have it now.", lost: "The wind turns the page over at the wrong moment. You can try again." },
      promises: { effect: "flood", at: "tavhai_fort", yes: "You know every promise that was made to it, word for word. They won't burn you.", no: "It is going to repeat old promises, and you don't know them. In the Timber Fort somebody remembers them.", again: "Listen to the old promises again", text: "The oldest falconer sits down with you by the fire. “Once more, then,” he says. “And this time, tell me what they said, not what you would like.”", won: "You repeat it, and he nods at every verb.", lost: "“They didn't say that they might,” he says. “They said that they would. That is the whole problem.”" },
      yeva: { effect: "stun", when: ["yeva", "stop"], yes: "Yeva Corl said that she would come, and she has. When it gets angry, her riders will beat the drums, and it will lose a blow each time.", no: "You won the Long Ride, and you won it alone. Nobody is going to beat the drums for you." },
      sefa: { when: ["sefa", "tell"], yes: "The clans know the truth, and they have come together. Their riders have already tired it: it is weaker.", no: "The clans don't know the truth. But the Voice of the Truce owes you something, and she has lent you her old war coat: it hits you less hard." },
    },
    end: { save: "last", npc: { name: "The black horse", sprite: "boss_oatbreaker" },
      text: [`The fire in its mane goes out. The great horse gets down on its knees, one after the other, and puts its head on the ground. It is only a horse now, very large and very old.

“There were three hundred of us,” it says. “We carried them through the war. They told us that if they won, we would never wear a saddle again. They said that the grass would be ours, as far as we could run.

“They won. They signed the truce on a Monday. On Tuesday they sold us.”

Behind you, both chiefs have come in through the gate. They have heard everything. Neither of them says that it isn't true.`,
      `The fire in its mane goes out, and the enormous horse slowly kneels down until its head is resting on the ground. It is only a horse now, although a very big and very old one.

“There were three hundred of us,” it says. “We carried them through the war. They told us that if they won, we would never wear a saddle again. They said that the grass would be ours, and that we could run as far as we wanted.

“They won. They swore the truce on a Monday, and on Tuesday they sold us.”

Both chiefs have come through the gate behind you, and they have heard every word. Neither of them says that it is a lie.`,
          `The fire goes out of its mane, and the great horse goes down, first on one knee and then on the other, until its head is resting on the ground. What's left is only a horse, if a very large and very old one.

“There were three hundred of us,” it says. “We carried them through that war. They told us that if they won there'd be no more saddles. They said the grass was to be ours, as far as we cared to run.

“Well, they won. The truce was sworn on a Monday. By the Tuesday we'd been sold.”

Both chiefs have come in through the gate behind you, and they've heard every word of it. You notice that neither of them says it's a lie.`],
      question: "What do you tell them?",
      choices: [
        { id: "keep", text: "“You promised. Now keep it.”", result: "Nobody speaks for a while. Then Maelis Orrun takes the saddle off her own horse and throws it on the ground, and Corva Tavhai opens the gate, all of it. There are only eleven of the old horses left. They go out slowly, and then not slowly. In the evening a big black shape walks along the edge of both camps, on guard, because it said that it would.", gift: { shards: 6, items: ["amulet"] } },
        { id: "leave", text: "“Go, and don't come back.”", result: "It looks at you, and then at the two chiefs. “I was told that before,” it says. It walks out through the ninth gate and across the salt, and it doesn't look back. The attacks stop that night. The chiefs pay you well and thank you, and they don't look at each other. You understand why.", gift: { shards: 12 } },
      ] },
  },
};

export const STEPPE_QUESTS = {
  m07_1: {
    code: "M07-1", bestAt: 6, title: "Say It Like She Said It", kind: "Peace talks", minutes: 15,
    about: "Two chiefs refuse to speak to each other. Carry their words, and get an agreement about the ford.",
    intro: [`Hunter,

Far to the north there is a sea of grass called Tarn Ovoy. Two clans live there: the Orrun, who have horses, and the Tavhai, who have hawks. Twenty years ago they had a war. Then they swore a truce, and it ends this season.

To renew it, they must agree about one thing: Quarrel Ford, the only water that both of them can use. But the two chiefs haven't spoken to each other for eleven years.

They have asked for somebody from outside to carry their words. Nobody writes anything there. You listen, you remember, and you repeat.

Start in the blue tents, with Maelis Orrun. Then go to the ford, and after that to the red fort, to Corva Tavhai. Be careful with your verbs. In Tarn Ovoy people have fought over smaller things.`,
      `Hunter,

Far to the north there is a place called Tarn Ovoy, which is a sea of grass where two clans, two big families of people, live. The Orrun breed horses, and the Tavhai train hawks, birds that hunt. They fought a war, and then they made a truce, a promise to stop fighting, for twenty years. The twenty years end this season.

The problem is Quarrel Ford, the only place with water that both clans need. They could solve it in one afternoon, but the two chiefs have not spoken to each other for eleven years.

For once they agree on something: a stranger can carry their words. Nobody there writes things down. You listen, you remember, and then you repeat it to the other person.

Go to see Maelis Orrun first, in the blue tents. Then look at the ford, and after that go to Corva Tavhai in the red fort. Be careful with your verbs.`,
          `Hunter,

A long way north of here lies Tarn Ovoy, which is grass, more grass, and two clans that can't stand each other. The Orrun breed horses. The Tavhai fly hawks. They fought a war, got tired of it, and swore a truce for twenty years. The twenty years run out this season.

The whole thing hangs on Quarrel Ford, the one stretch of water that both of them need. It could be settled in an afternoon, if the two chiefs were on speaking terms. They haven't been for eleven years.

What they've agreed on, for once, is to let an outsider carry their words. Nothing's put in writing up there. You listen, you remember, and you say it again to somebody who'd rather not hear it.

See Maelis Orrun first, in the blue tents, then have a look at the ford, and then go on to Corva Tavhai in the red fort. And mind your verbs. People there have gone to war over less.`],
    steps: [
      { type: "talk", at: "orrun_camp", npc: MAELIS, go: "Take the message from Maelis Orrun in the blue tents",
        scene: "In the biggest blue tent of the Orrun camp. Maelis Orrun gives the player a message about Quarrel Ford for the other chief, and the player has to repeat it back in reported speech.",
        open: ["“So you are the mouth!” shouts Maelis Orrun, and gives you a bowl of something hot. “Good. Tell her this: my horses must drink at the ford every day. Now, what did I say?”",
          "“So you are the messenger!” shouts Maelis Orrun, the chief of the horse people, and she gives you a bowl of something hot. “Here is the first part. My horses must drink at that ford every single day. Now, what did I just say?”",
          "“So you're the mouth!” roars Maelis Orrun, pushing a bowl of something hot into your hands. “Then here's the first part. My horses have to drink at that ford, every single day. Right. What did I just say?”"],
        goals: [
          { id: "need", text: "Repeat what she needs", rule: "The player has reported that Maelis's horses must or have to drink at the ford every day (she said that her horses had to drink…)." },
          { id: "pay", text: "Repeat what she refuses to do", rule: "The player has reported that Maelis won't pay for it or refuses to pay." },
          { id: "promise", text: "Repeat what she promises", rule: "The player has reported her promise that her riders won't carry weapons at the ford." },
        ],
        script: [
          { say: ["“Come on! What did I say about my horses?”", "“Well? Tell me. What did I say about my horses?”",
          "“Well? Out with it. What did I say about my horses?”"], options: {
            easy: [
              { text: "“You said that your horses had to drink every day.”", ok: true, why: "“Must” becomes “had to” when you report it: “You said that they had to drink.”" },
              { text: "“You said me that your horses had to drink every day.”", ok: false, why: "“Say” doesn't take the person: “You said that…” or “You told me that…”" },
              { text: "“You told that my horses must drink every day.”", ok: false, why: "“Tell” needs the person, and they are her horses: “You told me that your horses…”" }],
            mid: [
              { text: "“You said that your horses had to drink there every day.”", ok: true, why: "In reported speech “must” usually becomes “had to”." },
              { text: "“You said that your horses have to drank there every day.”", ok: false, why: "After “have to” or “had to” we use the basic verb: “drink”." },
              { text: "“You told that your horses had to drink there every day.”", ok: false, why: "“Tell” needs a person: “you told me”. Otherwise use “said”." }],
            full: [
              { text: "“You said your horses had to drink there, every single day.”", ok: true, why: "One tense back, and “that” can go. Exactly what she said." },
              { text: "“You said me your horses would have to drink there, every single day.”", ok: false, why: "“Say” doesn't take the person: “You said…” or “You told me…”" },
              { text: "“You asked if your horses drink there every single day.”", ok: false, why: "It wasn't a question: “You said your horses had to drink there.”" }] } },
          { say: ["“Yes! And I won't pay one shard for it. Not one! What did I say?”", "“That's right. And I am not going to pay for it, not one shard. Now you say it.”",
          "“That's it. And I'm not paying for it. Not a shard, not a button. Go on, let's hear it.”"], options: {
            easy: [
              { text: "“You said that you wouldn't pay for it.”", ok: true, why: "“Won't” becomes “wouldn't”." },
              { text: "“You said that you won't paid for it.”", ok: false, why: "“You said that you wouldn't pay for it.”: “would” + the simple verb." },
              { text: "“You said that I didn't pay for it.”", ok: false, why: "She was talking about herself: “You said that you wouldn't pay.”" }],
            mid: [
              { text: "“You said that you weren't going to pay a single shard for it.”", ok: true, why: "“Am going to” becomes “was going to” in reported speech." },
              { text: "“You said that you aren't going to pay a single shard for it yesterday.”", ok: false, why: "When it is reported later, “am not” becomes “wasn't”." },
              { text: "“You said me that you weren't going to pay a single shard for it.”", ok: false, why: "We don't say “said me”: “you said” or “you told me”." }],
            full: [
              { text: "“You refused to pay a shard for it.”", ok: true, why: "“Refuse to” + verb does the whole job of “I won't”." },
              { text: "“You refused paying a shard for it.”", ok: false, why: "“Refuse” takes “to” + verb: “You refused to pay.”" },
              { text: "“You denied to pay a shard for it.”", ok: false, why: "“Deny” is to say that something isn't true. For “I won't”: “refuse to”." }] } },
          { say: ["“Ha! But no rider of mine will carry a weapon there. That is a promise.”", "“Very good! Now the nice part. None of my riders will carry a weapon there, not even a fork. I promise.”",
          "“Not bad! Now the sweet part. No rider of mine will carry so much as a fork down there. On my word.”"], options: {
            easy: [
              { text: "“You promised that your riders wouldn't carry weapons.”", ok: true, why: "“Promised that” + “wouldn't”: a promise, one step back in time." },
              { text: "“You promised that your riders not carry weapons.”", ok: false, why: "The verb is missing: “wouldn't carry weapons”." },
              { text: "“You promised to your riders don't carry weapons.”", ok: false, why: "She made the promise to the Tavhai: “You promised that your riders wouldn't carry weapons.”" }],
            mid: [
              { text: "“You promised that none of your riders would carry a weapon there.”", ok: true, why: "“Will” becomes “would” after a verb in the past." },
              { text: "“You promised that none of your riders will have carry a weapon there.”", ok: false, why: "In reported speech “will carry” becomes “would carry”." },
              { text: "“You promised to none of your riders would carry a weapon there.”", ok: false, why: "After “promised” we use “that” + subject + “would”." }],
            full: [
              { text: "“You gave your word that your riders would go unarmed.”", ok: true, why: "“Give your word”: to promise. Nobody could twist that." },
              { text: "“You gave a word that your riders would go without arms.”", ok: false, why: "The phrase is “give your word”. And “without arms” sounds painful." },
              { text: "“You threatened that your riders would go unarmed.”", ok: false, why: "“Threaten” is to say that you'll do something bad. One verb like that, and there is a war." }] } },
        ],
        end: ["“A good mouth!” says Maelis. “Oh, and tell her that her hawks are chickens with a good tailor. That is part of the message.” You look at her. She is completely serious. “Go by the ford,” she says. “See for yourself.”",
          "“You are a good messenger,” says Maelis, and she looks pleased. “Oh, and tell her that her hawks are only chickens in nice clothes. That is part of the message.” She is not joking. “Go past the ford on your way,” she adds. “You should see it yourself.”",
          "“That's a good mouth,” says Maelis approvingly. “Oh, and tell her those hawks of hers are chickens with a good tailor. It's part of the message.” She doesn't seem to be joking. “Go round by the ford,” she adds. “See it for yourself.”"],
        fail: "“If you tell her that, she'll think that I'm giving her the horses,” says Maelis. “From the beginning!”" },
      { type: "read", at: "quarrel_ford", title: "Two herders at the ford", prop: "ui_talk", go: "Listen to the herders at Quarrel Ford",
        text: [`Two old herders are sitting on opposite sides of the water, one in blue and one in red. You speak to each of them alone.

THE BLUE ONE: “The Tavhai are thieves! They said that the water was theirs. In the mornings? No, we never come in the mornings. Why? We just don't.”

THE RED ONE: “The Orrun are animals! They told us to go away. In the afternoons? No, we aren't here in the afternoons. It's a habit.”

Between them, on a stone in the middle of the ford, there is a pot of tea and two cups.`,
        `There is an old herder, a man who looks after animals, on each side of the river. One wears a blue coat and the other a red one. You talk to each of them separately.

The man in blue says that the Tavhai are thieves and that they have always been thieves. Does he come here in the mornings? No, never. There is no special reason.

The man in red says that the Orrun are wild animals. Does he come here in the afternoons? No, he has always gone home by then.

On a flat stone in the middle of the ford there is a teapot, which is still warm, and two cups.`,
          `There's an old herder on either bank, one in a blue coat and one in a red. You have a word with each of them, separately.

The blue one tells you that the Tavhai are thieves, that they've always been thieves, and that they once had the nerve to say the water was theirs. Mornings? No, he's never down here of a morning. No particular reason.

The red one tells you that the Orrun are animals, and that one of them told him to clear off, back in his father's day. Afternoons? No, he wouldn't know about afternoons. He tends to have gone home by then.

On a flat stone in the middle of the ford there's a teapot, still warm, and two cups.`],
        question: "What is really happening at the ford?",
        choices: [
          { text: "The herders share it already, and they take turns.", ok: true, result: "Hawks in the morning, horses in the afternoon, and tea in between. They have done it for years, and nobody has told the chiefs. The two old men look at you with terror. You promise to choose your words. Now, the red fort." },
          { text: "The Orrun have taken the ford by force.", ok: false, result: "Then who is the second cup for? They share it: the Tavhai come in the morning and the Orrun in the afternoon. They have done it for years, and nobody has told the chiefs. Now, the red fort." },
          { text: "Nobody uses the ford any more.", ok: false, result: "The tea is warm! They share it: the Tavhai come in the morning and the Orrun in the afternoon. They have done it for years, and nobody has told the chiefs. Now, the red fort." },
        ] },
      { type: "choose", at: "tavhai_fort", save: "words", go: "Take the message to the red fort", npc: { name: "Corva Tavhai", sprite: "npc_corva" },
        text: [`Corva Tavhai is feeding a hawk with small pieces of meat. She doesn't look at you.

“You have come from her,” she says. “What did she say?”

You have the three parts of the message in your head: the horses must drink, she won't pay, and her riders will carry no weapons.

You also have the chickens with a good tailor. Maelis told you that it was part of the message. The hawk is looking at you with one yellow eye.`,
        `Corva Tavhai, the chief of the hawk people, is feeding one of her birds. She doesn't turn round.

“You come from her,” she says. “What did she say?”

You remember the message in three parts: her horses must drink there, she will not pay, and her riders will not carry weapons.

There is also the part about the chickens, which Maelis said was part of the message. The hawk is looking at you with one yellow eye.`,
          `Corva Tavhai is feeding a hawk, one sliver of meat at a time, and she doesn't turn round.

“You've come from her,” she says. “And what did she say?”

You have it all in your head, in three parts: the horses have to drink, there'll be no payment, and her riders will come unarmed.

Then there's the bit about the chickens and the tailor, which you were told, quite firmly, was part of the message. The hawk has turned its head and is considering you with one yellow eye.`],
        question: "What do you repeat?",
        choices: [
          { id: "exact", text: "Everything, chickens included.", result: "There is a terrible silence. Then the corner of Corva's mouth moves. “She said that eleven years ago too,” she says. “If you had left it out, I would have known that you were lying. Sit down.”" },
          { id: "soft", text: "The three parts, and something kind about the hawks.", result: "“She said that they were beautiful?” asks Corva slowly. “Maelis Orrun?” She gives the hawk another piece of meat. “How she has changed,” she says. She doesn't sound happy, and she doesn't ask you to sit down." },
        ] },
      { type: "talk", at: "tavhai_fort", npc: CORVA, go: "Get an answer from Corva Tavhai",
        scene: "In the falconers' hall of the red fort. The player has delivered Maelis Orrun's message about Quarrel Ford and now has to find an arrangement that Corva Tavhai will promise to keep. The herders of both clans already share the ford in secret: hawks in the morning, horses in the afternoon.",
        open: ["“Horses frighten my hawks,” says Corva. “My hawks hunt at the ford. So my answer is no. Unless you have something better.”",
          "“Horses frighten my hawks,” says Corva, “and my hawks hunt at the ford. So my answer is no, unless you can offer me something better than her opinion.”",
          "“Horses put my hawks off,” says Corva, “and the ford is where my hawks hunt. So the answer is no. Unless you've got something better to offer me than her opinion.”"],
        goals: [
          { id: "when", text: "Find out when the hawks hunt", rule: "The player has asked when or at what time the hawks hunt, or shown that they know that it is in the morning." },
          { id: "share", text: "Tell her what the herders do", rule: "The player has said that the herders of both clans already share the ford or take turns." },
          { id: "deal", text: "Propose a clear arrangement", rule: "The player has proposed a specific arrangement, for example hawks in the morning and horses in the afternoon." },
        ],
        script: [
          { say: ["“Well? I'm listening.”", "“Well? You have until my bird finishes eating.”",
          "“Well? You have until this bird has finished eating.”"], options: {
            easy: [
              { text: "“Can you tell me when your hawks hunt?”", ok: true, why: "After “can you tell me”, normal word order: “when your hawks hunt”." },
              { text: "“Can you tell me when do your hawks hunt?”", ok: false, why: "Inside another question there is no “do”: “…when your hawks hunt?”" },
              { text: "“Can you say me when your hawks hunt?”", ok: false, why: "With a person, “tell”: “Can you tell me…?”" }],
            mid: [
              { text: "“Could you tell me what time your hawks usually hunt?”", ok: true, why: "Inside a polite question the order is normal: “your hawks hunt”." },
              { text: "“Could you tell me what time do your hawks usually hunt?”", ok: false, why: "After “Could you tell me” we don't use “do”." },
              { text: "“Could you tell me at what time usually hunt your hawks?”", ok: false, why: "The subject goes before the verb: “your hawks usually hunt”." }],
            full: [
              { text: "“Could I ask what time of day they tend to hunt?”", ok: true, why: "An indirect question keeps normal word order. And “tend to”: usually." },
              { text: "“Could I ask what time of day do they tend to hunt?”", ok: false, why: "No “do” in an indirect question: “what time of day they tend to hunt”." },
              { text: "“Could I ask you for what time they use to hunt?”", ok: false, why: "“What time they usually hunt.” “Use to” isn't for habits in the present." }] } },
          { say: ["“At dawn. Always at dawn. Why do you ask?”", "“At dawn, of course. By midday there is nothing left to hunt. Why do you ask?”",
          "“Dawn, naturally. By noon there's nothing left to hunt. Why?”"], options: {
            easy: [
              { text: "“Your herders told me something. They already share the ford.”", ok: true, why: "“Told me”: “tell” with a person. And you didn't say any names." },
              { text: "“Your herders said me something. They already share the ford.”", ok: false, why: "“Say” doesn't take the person: “told me something”." },
              { text: "“Your herders told something to me that they already sharing the ford.”", ok: false, why: "“They told me that they already shared the ford.”" }],
            mid: [
              { text: "“Your herders have been sharing the ford with the others for years.”", ok: true, why: "“Have been sharing” + “for years” describes something that still continues." },
              { text: "“Your herders are sharing the ford with the others since years.”", ok: false, why: "With a period of time we use “have been” and “for”." },
              { text: "“Your herders have been share the ford with the others for years.”", ok: false, why: "After “have been” we need the “-ing” form: “sharing”." }],
            full: [
              { text: "“It turns out they've been taking turns for years, both lots.”", ok: true, why: "“It turns out” for a surprise, and “take turns”: first one, then the other." },
              { text: "“It turns up they've been taking turns for years, both lots.”", ok: false, why: "“Turn out” for a surprise. “Turn up” is to arrive." },
              { text: "“It results that they've been doing turns for years, both lots.”", ok: false, why: "“Resulta que” is “it turns out that”, and you “take turns”." }] } },
          { say: ["“My people? With hers? …And nobody has died?”", "“My own people. And hers. For years.” She puts down the meat. “And nobody thought that they should tell me.”",
          "“My people. And hers. For years.” She puts down the meat. “And nobody thought to mention it.”"], options: {
            easy: [
              { text: "“Nobody. So: hawks in the morning, horses in the afternoon?”", ok: true, why: "Short and clear. The best agreements fit on one line." },
              { text: "“Nobody. So: hawks on the morning, horses on the afternoon?”", ok: false, why: "“In” the morning, “in” the afternoon." },
              { text: "“Nobody hasn't died. So: hawks in the morning, horses after?”", ok: false, why: "One negative is enough: “Nobody has died.”" }],
            mid: [
              { text: "“What if your hawks hunted in the morning and their horses drank later?”", ok: true, why: "“What if” + past is a polite way to suggest an idea." },
              { text: "“What if your hawks would hunt in the morning and their horses drank later?”", ok: false, why: "After “what if” we don't use “would”." },
              { text: "“What about your hawks hunt in the morning and their horses drink later?”", ok: false, why: "“What about” is followed by “-ing”: “What about your hawks hunting…?”" }],
            full: [
              { text: "“All I'm suggesting is that you both agree to what's already going on.”", ok: true, why: "“Agree to” a proposal. She can't refuse something that already works." },
              { text: "“All I'm suggesting is you both to agree with what's already going on.”", ok: false, why: "“Suggest that you agree”, and you “agree to” a plan (“with” a person)." },
              { text: "“I suggest you to agree to what's already going on.”", ok: false, why: "“Suggest” never takes “to”: “I suggest (that) you agree…”" }] } },
        ],
        end: ["“Tell her that I agree,” says Corva at last. “Tell her that I promised. And tell her that her horses smell.” She thinks for a moment. “That is part of the message too.” The agreement must be spoken in the Oath Ring.",
          "“You can tell her that I agree,” says Corva at last. “You can tell her that I have promised. And you can tell her that I could smell her horses from here. That is part of the message.” Now you have to say all of it aloud in the Oath Ring, the circle where promises are made.",
          "“You may tell her that I agree,” says Corva at last. “You may tell her that I've promised. And you may tell her that I could smell her horses from here.” A pause. “That's part of the message.” It'll have to be said aloud, in the Oath Ring, by you."],
        fail: "The hawk finishes eating. “I told you that I would listen,” says Corva. “I didn't say that I would wait.”" },
      { type: "fight", at: "oath_ring", foes: [bearer], go: "Go to the Oath Ring", text: "Both chiefs are waiting outside the circle, back to back. Inside there is a third person: a pale soldier with a torn flag. He died in the old war, and nobody has told him that it is finished. He won't let anybody speak of peace.", won: "You tell him that the war is over. He asks who won. “Nobody,” you say. “Ah,” he says, and he puts down the flag." },
      { at: "oath_ring", on: "words", by: {
        exact: { type: "read", title: "The words of the agreement", prop: "mural", go: "Say the promises in the Oath Ring",
          text: [`It is time. You must say what each chief promised, and use the right verb.

MAELIS said: “My riders won't carry weapons at the ford.”
CORVA said: “All right, the horses can drink in the afternoon.”`,
          `It is time to say, in front of both chiefs, what each of them has promised. You must not make any mistake with the verbs.

Maelis said: “None of my riders will carry a weapon there.”
Corva said: “The horses may drink in the afternoons.”`,
          `The moment has come. You're to say in front of both of them what each has undertaken, and there's to be no mistake about the verbs.

Maelis's own words: “No rider of mine will carry a weapon down there.”
Corva's own words: “Very well. The horses may drink in the afternoons.”`],
          question: "What do you say?",
          choices: [
            { text: "“Maelis promised not to bring weapons, and Corva agreed to share the water.”", ok: true, result: "The posts make a deep sound, like a drum under the ground. It is done. “She really told you about the chickens?” asks Maelis on the way out. “She did,” says Corva, behind her. It is the first thing that she has said to her in eleven years." },
            { text: "“Maelis refused to bring weapons, and Corva offered to drink the water.”", ok: false, result: "The posts are silent. Both chiefs turn round and look at you. You breathe, and you say it again: Maelis promised not to bring weapons, and Corva agreed to share the water. This time there is a deep sound, like a drum. It is done." },
            { text: "“Maelis threatened to bring weapons, and Corva agreed.”", ok: false, result: "Forty hands go to forty swords. “PROMISED NOT TO!” you shout. “Maelis promised not to bring weapons, and Corva agreed to share the water!” Slowly, the hands go back. It is done, and you need to sit down." },
          ] },
        soft: { type: "read", title: "Something that nobody said", npc: { name: "Maelis Orrun", sprite: "npc_maelis" }, go: "Say the promises in the Oath Ring",
          text: [`You are ready to speak, but Corva speaks first. “And thank you for your kind words about my birds,” she says, over her shoulder.

“WHAT kind words?” says Maelis.

Everybody looks at you. In the Oath Ring you can only say what is true.`,
          `You have opened your mouth to begin, but Corva speaks first. “By the way, I liked what you said about my birds,” she tells Maelis.

“What did I say about your birds?” asks Maelis.

Everybody is very quiet and looking at you, and inside the Oath Ring you can only say true things.`,
          `You've opened your mouth to begin when Corva gets in first. “I was touched, by the way,” she says over her shoulder, “by what you said about my birds.”

“By what I said about your WHAT?” says Maelis.

It goes very quiet. Everybody's looking at you, and in the Oath Ring there's only one kind of thing that can be said.`],
          question: "What do you say?",
          choices: [
            { text: "“She didn't say that. She told me that they were chickens with a good tailor.”", ok: true, result: "There is a long silence, and then Corva laughs. Nobody there has ever heard it before; the hawks fly up. The agreement is sworn. But the Tavhai have learnt that you change things, and from now on they will count their fingers after they speak to you." },
            { text: "“She said that they were beautiful, but she was asleep.”", ok: false, result: "One of the carved posts falls down. “She told me that they were chickens with a good tailor,” you admit. Corva looks at Maelis for a long time. The agreement is sworn, because both of them need the water. Nobody thanks you." },
            { text: "“I don't remember exactly.”", ok: false, result: "A messenger who doesn't remember! An old man in the crowd begins to cry. In the end you tell the truth about the chickens. The agreement is sworn, because both of them need the water. Nobody thanks you." },
          ] },
      } },
    ],
    epilogueOn: "words",
    epilogue: { exact: "On the steppe they are saying that a stranger repeated an insult to Corva Tavhai's face, and lived. It is already a song. The song has changed the insult.", soft: "The horses drink in the afternoon. Both clans keep their word, and both of them check yours." },
    reward: { xp: 135, shards: 5, items: ["potion", "scroll"], piece: "steppe_belt", best: ["aegis"] },
  },

  m07_2: {
    code: "M07-2", bestAt: 5, title: "The Long Ride", kind: "Race", minutes: 14,
    about: "Ride in the great race of the steppe and win a promise for forty families.",
    intro: [`Hunter,

Once a year there is a race in Tarn Ovoy. It is called the Long Ride. The winner can ask any chief for one promise, and the chief can't say no.

Forty families are trapped between the two clans. They want to go home, but nobody will let them pass. They can't ride in the race, because they have sold their horses to buy bread.

So you are going to ride for them. A man called Maro Tesk has a very good mare, and perhaps he will lend her to you. He loves her more than most of his family.

You will hear a lot of advice before the race. Ask yourself each time: who saw it, and who only heard it?`,
      `Hunter,

I hope that you can ride a horse. Once a year the people of Tarn Ovoy have a great horse race called the Long Ride. The winner can ask any chief for one promise, and the chief is not allowed to say no.

Forty families are trapped between the two clans. They want to go home, but neither clan will let them pass. They have no horses, because they had to sell them to buy bread.

So you are going to ride for them. A horse breeder called Maro Tesk has a wonderful mare, and perhaps he will lend her to you. Be careful, because he loves her more than most of his family.

Before the race many people will give you advice. Before you follow it, ask yourself whether that person saw the thing or only heard about it.`,
          `Hunter,

I hope you can ride. Once a year Tarn Ovoy holds a race known as the Long Ride, and whoever wins it can ask any chief for one promise. The chief isn't allowed to refuse. It's the nearest thing they have to a council.

There are forty families stuck between the two clans, trying to get home, with nobody willing to let them through. They'd have entered somebody themselves, only they've sold their horses to buy bread.

That leaves you. A breeder called Maro Tesk has a remarkable mare, and may be talked into lending her. Go carefully. He's fonder of her than of most of his relations.

You'll be given a great deal of advice before the start. Before you take any of it, ask yourself who saw the thing with their own eyes, and who merely heard about it.`],
    steps: [
      { type: "talk", at: "orrun_camp", npc: MARO, go: "Ask Maro Tesk for a horse in the Orrun camp",
        scene: "Between the horses of the Orrun camp. The player wants to borrow Maro Tesk's best mare, Biscuit, for the Long Ride, to win a promise for forty trapped families.",
        open: ["A man is brushing a brown mare and speaking to her softly. “This is Biscuit,” he says. “She says hello. What do you want from her?”",
          "A man is brushing a brown horse and saying sorry to her for the brush. “This is Biscuit,” he says. “She would like to know what you want.”",
          "A man is brushing down a chestnut mare and apologising to her for the brush. “This is Biscuit,” he tells you. “She'd like to know what it is you want.”"],
        goals: [
          { id: "why", text: "Say why you need her", rule: "The player has said that they want to win the race to help the families." },
          { id: "care", text: "Promise to look after her", rule: "The player has promised to look after the mare, to bring her back, or something similar." },
          { id: "advice", text: "Ask about the course", rule: "The player has asked for advice about the route, the gully, or what his daughter told him." },
        ],
        script: [
          { say: ["“Biscuit doesn't run for money. Why do you want to ride?”", "“She doesn't run for money. So why should she run for you?”",
          "“She won't run for money, you know. She's got principles. So why should she run for you?”"], options: {
            easy: [
              { text: "“To help forty families. They want to go home.”", ok: true, why: "“To” + verb for a purpose." },
              { text: "“For help forty families. They want to go home.”", ok: false, why: "For a purpose, “to” + verb: “To help forty families.”" },
              { text: "“To help forty families. They want go home.”", ok: false, why: "“Want to go”: “want” needs “to”." }],
            mid: [
              { text: "“I want to win so that forty families can go home.”", ok: true, why: "“So that” + subject + “can” explains the purpose." },
              { text: "“I want to win for that forty families can go home.”", ok: false, why: "We say “so that”, not “for that”." },
              { text: "“I want to win so that forty families to go home.”", ok: false, why: "After “so that” we need a subject and a modal verb." }],
            full: [
              { text: "“So that forty families can get home in one piece.”", ok: true, why: "“So that” + “can”: a purpose with a different subject." },
              { text: "“For that forty families can get home in one piece.”", ok: false, why: "“Para que” is “so that”." },
              { text: "“So that forty families to get home in one piece.”", ok: false, why: "After “so that” there is a normal sentence: “so that they can get home”." }] } },
          { say: ["“She likes that. And if she gets tired?”", "“She likes that. And what will you do if she gets tired in the middle of the race?”",
          "“She approves of that. And supposing she gets tired halfway?”"], options: {
            easy: [
              { text: "“Then I'll walk. I promise to look after her.”", ok: true, why: "“Promise to” + verb. And “look after”: to take care of." },
              { text: "“Then I'll walk. I promise to look for her.”", ok: false, why: "“Look for” is to search! To take care of somebody: “look after”." },
              { text: "“Then I'll walk. I promise looking after her.”", ok: false, why: "“Promise” takes “to” + verb: “I promise to look after her.”" }],
            mid: [
              { text: "“I would rather walk than hurt her.”", ok: true, why: "“Would rather” + verb + “than” + verb, without “to”." },
              { text: "“I would rather to walk than to hurt her.”", ok: false, why: "After “would rather” we don't use “to”." },
              { text: "“I had better walk than hurting her.”", ok: false, why: "To compare two choices we use “would rather… than”." }],
            full: [
              { text: "“I'd sooner carry her over the line than hurt her.”", ok: true, why: "“I'd sooner… than…”: I'd prefer. Two verbs without “to”." },
              { text: "“I'd sooner to carry her over the line than to hurt her.”", ok: false, why: "After “I'd sooner”, the verb without “to”." },
              { text: "“I sooner carry her over the line that hurt her.”", ok: false, why: "“I'd sooner… than…”: with “'d” and with “than”." }] } },
          { say: ["“She says yes! Now, do you know the way?”", "“Good, she says yes. I don't suppose that you know the way?”",
          "“Well, that's settled. She says yes. I don't suppose you know the course?”"], options: {
            easy: [
              { text: "“No. What did your daughter tell you about it?”", ok: true, why: "“Tell” + person. And you ask the one who was there." },
              { text: "“No. What did your daughter say you about it?”", ok: false, why: "With a person, “tell”: “What did your daughter tell you?”" },
              { text: "“No. What your daughter told you about it?”", ok: false, why: "The question needs “did”: “What did your daughter tell you?”" }],
            mid: [
              { text: "“I've heard that your daughter rode it yesterday. What did she say?”", ok: true, why: "“Rode” is past simple because “yesterday” is a finished time." },
              { text: "“I've heard that your daughter has ridden it yesterday. What did she say?”", ok: false, why: "With “yesterday” we use the past simple: “rode”." },
              { text: "“I've heard that your daughter rode it yesterday. What did she said?”", ok: false, why: "After “did” we use the basic verb: “say”." }],
            full: [
              { text: "“I was told your daughter rode it only yesterday.”", ok: true, why: "“I was told”: passive with a person as the subject. Very English." },
              { text: "“It was told me your daughter rode it only yesterday.”", ok: false, why: "“I was told (that)…”: the person is the subject." },
              { text: "“They said me your daughter rode it only yesterday.”", ok: false, why: "“They told me”, or better, “I was told”." }] } },
        ],
        end: ["“She rode the whole way yesterday,” says Maro. “She told me not to take the left path in the gully. The rain had broken it, she said.” He kisses the horse on the nose. “And Biscuit hates drums. So start fast.”",
          "“She rode the whole way yesterday,” says Maro. “She told me not to take the path on the left in the gully, the narrow valley, because the rain had broken it.” He kisses the mare on the nose. “One more thing. She hates drums, so you will probably start very fast.”",
          "“All of it, yesterday,” says Maro. “She told me on no account to take the left-hand path in the gully. The rain had washed it out, she said.” He kisses the mare on the nose. “One more thing. She can't abide drums. You'll find you start rather quickly.”"],
        fail: "“Biscuit would like to think about it,” says Maro. The mare is eating your sleeve." },
      { type: "read", at: "drumhill", title: "The rules of the Long Ride", npc: { name: "Yeva Corl, champion", sprite: "npc_yeva" }, go: "Go to the start of the race on Drumhill",
        text: [`The judge reads the rules aloud: “Ride through the gully to Eagle Crags. Take a feather from the box. Come back across the White Pan. The first one to touch the big drum wins.”

A tall woman on a grey horse smiles at you. It is Yeva Corl. She has won four times.

“I'll give you some advice,” she says. “My cousin told me that a friend had told him that the RIGHT path in the gully was closed. So take the left one.”

Then the drums begin, and Biscuit doesn't wait for the end.`,
        `A judge with a very loud voice explains the rules: you ride through the gully to Eagle Crags, you take a feather from a box to show that you were there, you come back across the White Pan, and the first rider who touches the big drum wins.

The woman next to you is Yeva Corl, who has won the race four times. “Don't take the right path in the gully,” she says. “My cousin's friend said that it was blocked. Take the left one.”

Before you can ask her anything, the drums start, and Biscuit runs.`,
          `A judge with a very big voice gives out the rules: through the gully to Eagle Crags, one feather from the box to prove you've been, back over the White Pan, and the first hand on the great drum wins.

The woman on the grey beside you is Yeva Corl, who has won it four times. She leans over.

“Word of advice,” she says. “It's the right-hand path you want to avoid, in the gully. My cousin had it from a friend of his that it was blocked. I'd go left.”

You're about to ask her which friend when the drums start, and Biscuit decides that the conversation is over.`],
        question: "Which path do you take in the gully?",
        choices: [
          { text: "The right one. Maro's daughter saw it with her own eyes.", ok: true, result: "Yeva heard it from a cousin, who heard it from a friend. Maro's daughter was there yesterday. You go right, and the path is good and dry. From the left side you hear stones falling, and somebody saying things about their cousin." },
          { text: "The left one. Yeva has won four times.", ok: false, result: "She has won four times, but she has only heard about the path. The left one ends in a hole. You go back, you take the right one, and you lose two minutes and a hat. Maro's daughter was there: that is worth more than any champion's cousin." },
          { text: "Neither. You go over the top.", ok: false, result: "Biscuit looks at the wall of rock, and then she looks at you. You take the right path, like Maro's daughter told you to in the first place, but you have lost a minute." },
        ] },
      { type: "fight", at: "wolfcut_gully", foes: [worg], go: "Ride through Wolfcut Gully", text: "The path turns, and there is a wolf on it, as big as a calf. It isn't part of the race. It has understood that once a year a lot of meat comes through here, very fast, in a line.", won: "The wolf limps off to wait for somebody slower. The road goes up now, to the crags and the box of feathers." },
      { type: "read", at: "eagle_crags", title: "The box of feathers", prop: "ui_match", go: "Take a feather at Eagle Crags",
        text: [`There are three boxes on the rock and an old falconer sitting next to them. He is almost deaf.

“The judge told me to tell you something,” he says. “He said that the feather wasn't in the first box. No, wait. He said that the first box was empty. And he told me not to let anybody open the red one, because there is an eagle in it.”

The first box is blue. The second one is red. The third one is green.`,
        `There are three boxes on the rock, a blue one, a red one and a green one. Next to them there is a very old man who trains hawks.

“I had to tell you something,” he says. “What was it? Oh, yes. He said that the first box was empty. And he told me not to let anybody open the red one. I asked him why, and he said that I would find out.” Something is moving inside the red box.`,
          `There are three boxes in a row on the rock, blue, red and green, and beside them an extremely old falconer with a hand behind his ear.

“I was to tell you something,” he says. “Now, what was it? He said not to bother with the first one, there was nothing in it. That was it. And I was on no account to let anybody open the red one. I asked him why not, and he said I'd find out.” Something inside the red box moves.`],
        question: "Which box do you open?",
        choices: [
          { text: "The green one.", ok: true, result: "It is full of feathers. You take one and put it in your hat. “What did he say?” asks the old man. “He said thank you,” you shout. Far below you, the White Pan is shining like a plate." },
          { text: "The red one.", ok: false, result: "There is an eagle in it. It has been in there since breakfast, and it has opinions. When it has finished, you take a feather from the green box. Far below you, the White Pan is shining like a plate." },
          { text: "The blue one.", ok: false, result: "It is empty, as he told you. You find the feathers in the green one. Far below you, the White Pan is shining like a plate." },
        ] },
      { type: "choose", at: "white_pan", save: "yeva", go: "Cross the White Pan", title: "The white crust", npc: { name: "Yeva Corl", sprite: "npc_yeva" },
        text: [`The salt is so white that you ride with your eyes half closed. Yeva Corl is in front of you. Then there is a noise like a plate breaking, and she isn't in front of you any more.

The crust has opened. Her grey horse is in the mud up to its chest, and she is holding its head up with both arms.

“Go on!” she shouts. “You'll win! Go!”

There is nobody else behind you. On the hill you can see the big drum. You think of the forty families, and the horse makes a sound.`,
        `The White Pan is a lake of dry salt, and it is so white that you can hardly keep your eyes open. Yeva Corl is a little way in front of you. Then you hear a loud crack.

The salt has broken. Yeva's horse is in the soft ground up to its chest, and she is holding its head up with both arms.

“Don't stop!” she shouts. “You have won! Go on!”

Nobody else is near. You can see the big drum from here, and you think of the forty families. Then her horse makes a terrible noise.`,
          `The glare is so bad that you're riding with your eyes almost shut. Yeva Corl is a length ahead of you. There's a crack like a dinner plate, and then she isn't.

The crust has given way. The grey is in it up to the chest, and she has both arms round its neck to keep its head clear.

“Don't you dare stop!” she shouts. “You've won it, you idiot! Go on!”

Nobody else is anywhere near. You can see the hill from here, and the great drum on top of it. You think of the forty families. Then the horse makes a noise that you'd rather not have heard.`],
        question: "What do you do?",
        choices: [
          { id: "stop", text: "Stop and pull them out.", result: "You tie your rope to Biscuit, and Biscuit pulls like three horses. When the grey is out, Yeva sits on the salt and says nothing for a while. “Follow me,” she says then. “There is a hard line under the salt. My mother showed it to me. I have never told anybody.”", gift: { items: ["potion"] } },
          { id: "win", text: "Ride on. Forty families need this.", result: "You don't look back. It is a perfect race. Biscuit slows down twice, by herself, and turns her head, and twice you have to ask her to go on.", gift: { shards: 5 } },
        ] },
      { at: "drumhill", on: "yeva", by: {
        stop: { type: "read", title: "The last hundred metres", prop: "ui_talk", go: "Finish the race on Drumhill",
          text: [`You and Yeva come up the hill side by side. At the top she holds her horse back, just a little, and you touch the drum first.

“She stopped!” shout the people. “No,” says Yeva. “I was told to.” She looks at the forty families. “My horse told me.”

Now you can ask for one promise. Every chief is listening. In Tarn Ovoy a promise is worth only what its words say.`,
          `The two of you come up the hill together. Just before the drum, Yeva slows her horse a little, and your hand touches the drum first.

“She stopped!” shouts somebody. “I did not stop,” says Yeva Corl. “I was beaten.” Then she smiles at the forty families.

Now you can ask for one promise, and all the chiefs are listening. Here a promise means exactly what its words say, and nothing more.`,
          `You come up the hill neck and neck. A yard from the drum she sits back in the saddle, by an inch or so, and it's your hand that gets there first.

“She pulled up!” somebody shouts. “I did not,” says Yeva Corl loudly. “I was overtaken.” And she winks at the forty families.

One promise is yours to ask for, with every chief on the steppe listening. Up here a promise is worth exactly what its words say, and not a hair more.`],
          question: "What do you ask them to promise?",
          choices: [
            { text: "“Promise to let these families pass, today and with everything they own.”", ok: true, result: "Who, what and when. There isn't a hole in it anywhere. “I promise,” says Maelis Orrun, and “I promise,” says Corva Tavhai, and the drums begin: it is Yeva's riders, all forty of them, and they are playing for you. Biscuit hides behind Maro." },
            { text: "“Promise to think about these families.”", ok: false, result: "“I promise to think about them,” says one chief quickly. Yeva coughs. “She means: promise to let them pass, today, with everything they own.” There is a silence. “I promise,” they say. Yeva's riders beat the drums for you, and you decide to buy her dinner." },
            { text: "“Promise that these families are good.”", ok: false, result: "“They are very good,” says one chief, and gets up to leave. Yeva coughs. “She means: promise to let them pass, today, with everything they own.” The chief sits down again. “I promise.” Yeva's riders beat the drums for you, and you decide to buy her dinner." },
          ] },
        win: { type: "read", title: "The winner", prop: "ui_talk", go: "Finish the race on Drumhill",
          text: [`You touch the drum. You are the first, and nobody else is even on the hill. The judge lifts your arm. People clap, politely. Someone asks where Yeva is, and you point at the salt, and a lot of them start to run.

You can still ask for one promise. The chiefs are listening. In Tarn Ovoy a promise is worth only what its words say.`,
          `Your hand is on the drum before any other rider has reached the hill. The judge holds up your arm, and some people clap politely. Then somebody asks where Yeva is. You point, and many of the people run away to help her.

You can still ask for your promise, and the chiefs are listening. Here a promise means exactly what its words say, and nothing more.`,
          `Your hand is on the drum before the next rider has even reached the hill. The judge raises your arm, and there's some applause, of the kind that people give out of good manners. Somebody asks what's become of Yeva. You point. Quite a lot of the audience leaves, running.

The promise is still yours to ask for, and the chiefs are listening. Up here it'll be worth exactly what its words say, and not a hair more.`],
          question: "What do you ask them to promise?",
          choices: [
            { text: "“Promise to let these families pass, today and with everything they own.”", ok: true, result: "Who, what and when: there isn't a hole in it. “I promise,” say the chiefs. The families go home that afternoon, and they thank you with tears in their eyes. In the evening Yeva comes back on foot. The drums are silent." },
            { text: "“Promise to think about these families.”", ok: false, result: "“I promise to think about them,” says one chief, and gets up. You need three more tries to close all the holes, but the families go home that night. Yeva comes back on foot. The drums are silent." },
            { text: "“Promise that these families are good.”", ok: false, result: "“They are very good,” says one chief, and gets up. You need three more tries to close all the holes, but the families go home that night. Yeva comes back on foot. The drums are silent." },
          ] },
      } },
    ],
    epilogueOn: "yeva",
    epilogue: { stop: "Forty families are at home, and a champion has told everybody that she was beaten by somebody better. She says that if you ever need drums, you only have to say it.", win: "Forty families are at home. You have the fastest time in the history of the Long Ride. Biscuit hasn't looked at you since." },
    reward: { xp: 155, shards: 6, items: ["potion", "aegis"], piece: "steppe_boots", best: ["scroll"] },
  },

  m07_3: {
    code: "M07-3", bestAt: 6, title: "The Rider Who Never Came", kind: "Mystery", minutes: 15,
    about: "A messenger left with the words that renew the truce, and never arrived. Find out what happened to her.",
    intro: [`Hunter,

In Tarn Ovoy a truce isn't a paper. It is a speech. A messenger learns it by heart and says it, word for word, to the other clan. If nobody says it, there is no truce.

Four days ago Ilka Renn left Fourwinds Post with that speech in her head. She has never been late in her life. She didn't arrive.

The Orrun say that the falconers have killed her. The falconers say that it was the mercenaries. The mercenaries say that nobody has paid them for it.

Begin at the post, with the boy who looks after the horses. Then ask yourself three things: where she was going, who told her to go there, and who doesn't want people to hear her.`,
      `Hunter,

In Tarn Ovoy a truce is not written on paper. It is a speech. A messenger learns it by heart and then says it to the other clan, word for word. If the speech is not said, there is no truce.

Four days ago a rider called Ilka Renn left Fourwinds Post with that speech in her head. She has never been late, but nobody has seen her since then.

The horse people say that the hawk people have killed her. The hawk people say that it was the mercenaries, soldiers who fight for money.

Start at the post, and talk to the boy who looks after the horses. Then find out which way she went, who told her to go that way and who does not want the speech to be heard.`,
          `Hunter,

A truce, in Tarn Ovoy, isn't a piece of paper. It's a speech. A messenger learns it by heart and delivers it to the other clan, word for word, and if it isn't delivered there isn't a truce.

Four days ago a rider called Ilka Renn set out from Fourwinds Post with that speech in her head. She's never been so much as an hour late. She hasn't been seen since.

The Orrun say that the falconers did away with her. The falconers say it was the mercenaries. The mercenaries say that if they had, there'd be a bill.

Start at the post, with the boy who looks after the horses. After that it comes down to three questions: which way she went, who told her to, and who'd rather that speech wasn't heard.`],
    steps: [
      { type: "talk", at: "fourwinds_post", npc: TAM, go: "Ask the stable boy at Fourwinds Post",
        scene: "In the stable of Fourwinds Post. The player asks the stable boy, Wick, about the messenger Ilka Renn, who left four days ago. Her horse has come back without her.",
        open: ["The boy is standing in front of a horse, with his arms open, as if to hide it. It doesn't work. “I didn't do anything,” he says.",
          "The stable boy is standing in front of a horse with his arms open, because he doesn't want you to see it. “It wasn't my fault,” he says, before you can say anything.",
          "The boy has planted himself in front of a horse with his arms spread wide, evidently hoping you won't notice it. “It wasn't me,” he says, before you've opened your mouth."],
        goals: [
          { id: "said", text: "Ask what she said before she left", rule: "The player has asked what Ilka said or told him before leaving." },
          { id: "way", text: "Ask which way she went or why", rule: "The player has asked which road she took, or why she changed it." },
          { id: "horse", text: "Ask about her horse", rule: "The player has asked about the horse: when or how it came back, or what was on its hooves." },
        ],
        script: [
          { say: ["“Nobody has asked me anything. Everybody just shouts.”", "“Nobody has asked me anything. People just come in here and shout at me.”",
          "“Nobody's asked me a thing. They just come in here and shout.”"], options: {
            easy: [
              { text: "“What did Ilka say to you before she left?”", ok: true, why: "“Say” + “to” + person is fine: “What did she say to you?”" },
              { text: "“What did Ilka say you before she left?”", ok: false, why: "“Say to you” or “tell you”: “What did she tell you?”" },
              { text: "“What Ilka told you before she left?”", ok: false, why: "The question needs “did”: “What did Ilka tell you?”" }],
            mid: [
              { text: "“Did she tell you where she was going before she left?”", ok: true, why: "Inside the question the order is normal: “where she was going”." },
              { text: "“Did she tell you where was she going before she left?”", ok: false, why: "After “where” in the middle of a question we don't change the order." },
              { text: "“Did she told you where she was going before she left?”", ok: false, why: "After “did” we use the basic verb: “tell”." }],
            full: [
              { text: "“I'm not going to shout. Did she mention where she was off to?”", ok: true, why: "“Mention” something, and “be off to”: to be leaving for a place." },
              { text: "“I'm not going to shout. Did she mention you where was she off to?”", ok: false, why: "“Mention” something “to” somebody. And normal word order: “where she was off to”." },
              { text: "“I'm not going to shout. Did she comment you where she was going?”", ok: false, why: "“Comentar” is “mention”: “Did she mention where she was going?”" }] } },
          { say: ["“She said that she would take the road by the ford. Then a man brought a note, and she changed her mind.”", "“She said that she would take the road by the ford, as she always did. Then somebody gave her a note, and she said that she wouldn't.”",
          "“She said she'd be taking the ford road, same as ever. Then somebody handed her a note and she said that she wasn't.”"], options: {
            easy: [
              { text: "“Did she tell you why?”", ok: true, why: "“Tell” + person + “why”. Short and good." },
              { text: "“Did she tell why?”", ok: false, why: "“Tell” needs the person: “Did she tell you why?”" },
              { text: "“Did she told you why?”", ok: false, why: "After “did”, the simple verb: “Did she tell you why?”" }],
            mid: [
              { text: "“Do you know what made her change her mind?”", ok: true, why: "“Make somebody” + verb, without “to”." },
              { text: "“Do you know what made her to change her mind?”", ok: false, why: "After “make somebody” we don't use “to”." },
              { text: "“Do you know what did make her change her mind?”", ok: false, why: "Inside a question we don't add “did”." }],
            full: [
              { text: "“Any idea what made her change her mind?”", ok: true, why: "“Make” + person + verb without “to”." },
              { text: "“Any idea what made her to change her mind?”", ok: false, why: "“Make” somebody do something, without “to”." },
              { text: "“Any idea what made her change of idea?”", ok: false, why: "“Cambiar de idea” is “change your mind”." }] } },
          { say: ["“She told me that the Tavhai had moved their camp. She asked me to keep her dinner warm. It's still warm.”", "“She said that the Tavhai had moved their camp, so she had to go another way. She asked me to keep her dinner warm.” His voice shakes. “And I have been keeping it warm.”",
          "“She told me the Tavhai had moved camp, so she'd have to go another way. She asked me to keep her dinner warm.” His voice wobbles. “I have been.”"], options: {
            easy: [
              { text: "“You did well. What was the horse like when it came back?”", ok: true, why: "“What was it like?” asks for a description. And he needed to hear that." },
              { text: "“You did good. How was the horse like when it came back?”", ok: false, why: "“What was it like?”, and “you did well”: an adverb." },
              { text: "“You did well. What did the horse like when it came back?”", ok: false, why: "That asks about its tastes: “What was the horse like?”" }],
            mid: [
              { text: "“Was there anything unusual about the horse when it came back?”", ok: true, why: "“Anything unusual about” asks if something was different." },
              { text: "“Was there something unusual of the horse when it came back?”", ok: false, why: "We say “unusual about”, and in questions “anything”." },
              { text: "“Had there anything unusual about the horse when it came back?”", ok: false, why: "We say “Was there…?”" }],
            full: [
              { text: "“You've done her proud. Was there anything odd about the horse?”", ok: true, why: "“Do somebody proud”, and “anything” + adjective." },
              { text: "“You've done her proud. Was there anything of odd about the horse?”", ok: false, why: "“Anything odd”, without “of”." },
              { text: "“You've made her proud of. Was there odd something about the horse?”", ok: false, why: "The adjective goes after: “anything odd”." }] } },
        ],
        end: ["“It wasn't hurt,” says Wick. “But it had something white on its feet. I tasted it. It was salt!” There is no salt on the road by the ford. The man who brought the note, he says, counts money for the soldiers. He is called Kesh, and he is always in the Burnt Stockade.",
          "“It wasn't hurt,” says Wick. “But its feet were white, so I tasted them. It was salt.” There is no salt on the road by the ford. He also says that the note was brought by a man called Kesh, who pays the mercenaries at the Burnt Stockade.",
          "“Not a scratch on it,” says Wick. “Only its hooves were all white. So I licked one.” He seems to feel that this needs no explanation. “It was salt.” There's none on the ford road. The note, he adds, came by a man called Kesh, who counts the mercenaries' money, down at the Burnt Stockade."],
        fail: "“You're shouting too,” says Wick. You weren't. But he has gone up the ladder, and he has taken it with him." },
      { type: "read", at: "burnt_stockade", title: "The note", npc: { name: "Bastor Kesh, paymaster", sprite: "npc_kesh" }, go: "Find the man who carried the note at the Burnt Stockade",
        text: [`“I only carried it,” says Bastor Kesh. “I was told to give it to the girl and to ask nothing.” He still has a copy, because he copies everything.

“The Tavhai have moved. Go across the White Pan, to the tents on the other side. It was said, and it is so.”

“Who gave it to you?” you ask. He doesn't know: a servant. But you have heard that last sentence before. Everybody in Tarn Ovoy has:

A mercenary always ends with “On my pay.”
A falconer always ends with “As the hawk sees it.”
Only the Voice of the Truce ends with “It was said, and it is so.”`,
        `“I only carried it,” says Bastor Kesh, the man who pays the soldiers. “Somebody told me to give it to the girl and not to ask questions.” However, he always makes a copy of everything.

The copy says: “The Tavhai have moved their camp. Cross the White Pan and go to the tents on the other side. It was said, and it is so.”

He doesn't know who gave it to him. But the last line is important, because people here finish a message in their own way. A soldier says “On my pay” and a hawk trainer says “As the hawk sees it”. Only one person says “It was said, and it is so”: the Voice of the Truce, the woman who repeats the promises between the clans.`,
          `“I carried it, that's all,” says Bastor Kesh. “I was told to hand it to the girl and not to ask.” Being the sort of man who copies everything, however, he copied it.

“The Tavhai have moved camp. Cross by the White Pan and make for the tents on the far side. It was said, and it is so.”

Who gave it to him he can't say; some servant. But the last line has caught your eye. People here end a message the way that others sign a letter. A mercenary says “On my pay.” A falconer says “As the hawk sees it.” As for “It was said, and it is so”, there's one person on the whole steppe that uses it, and it's the Voice of the Truce.`],
        question: "Who wrote the note?",
        choices: [
          { text: "Sefa Morrun, the Voice of the Truce.", ok: true, result: "The woman who has kept the peace for twenty years sent the messenger of peace into the desert. It makes no sense, so you must be missing something. The falconers keep every old speech on cords with knots, up at Eagle Crags." },
          { text: "A falconer.", ok: false, result: "A falconer would end with “As the hawk sees it.” Only the Voice of the Truce says “It was said, and it is so”: that is Sefa Morrun, who has kept the peace for twenty years. It makes no sense, so you must be missing something. The falconers keep every old speech on cords with knots, up at Eagle Crags." },
          { text: "Bastor Kesh himself.", ok: false, result: "He would end with “On my pay.” Only the Voice of the Truce says “It was said, and it is so”: that is Sefa Morrun, who has kept the peace for twenty years. It makes no sense, so you must be missing something. The falconers keep every old speech on cords with knots, up at Eagle Crags." },
        ] },
      { type: "fight", at: "eagle_crags", foes: [wyvern], go: "Climb to the falconers' store at Eagle Crags", text: "A wyvern has made its nest in front of the door. It is made of sticks, bones and most of a cart. She has heard you come up. She has a tail with a sting at the end, and it moves by itself, like a cat's.", won: "The wyvern flies away, complaining. An old falconer opens the door just a little. “Has it gone?” asks Borric. “I've been in here since Tuesday.”" },
      { type: "read", at: "eagle_crags", title: "The knots of twenty years ago", npc: { name: "Borric, keeper of the knots", sprite: "npc_borric" }, go: "Ask Borric about the first speech",
        text: [`Borric takes down an old cord and reads it with his fingers. “This is the first speech of the truce,” he says. “I made the knots myself, while the old Orrun chief was speaking. He said: ‘We will BURN the grass that we can't share.’”

You know the speech. Every child on the steppe knows it. It says: “We will share the grass that we can't burn.”

“Yes,” says Borric. “That is what the Voice repeated to us afterwards. Sefa Morrun was very young. I told her that she had made a mistake. She told me that I had bad knots.”`,
        `The people of the hawk clan remember old speeches by making knots in long ropes. Old Borric takes down one of them.

“This is the first speech of the truce,” he says. “I tied the knots while the old chief of the horse people was speaking. He said: ‘The grass that we cannot share, we will burn.’”

But everybody knows that speech, and it says: “The grass that we cannot burn, we will share.”

“That is how the Voice repeated it,” says Borric. “She was a young girl then. I told her that she had changed the order of the words, and she said that my knots were wrong. They weren't.”`,
          `Borric lifts down an old cord and runs it through his fingers. “First speech of the truce,” he says. “I tied this as the old Orrun chief was speaking. ‘What grass we cannot share, we will burn.’ That's what he said.”

It isn't what you've heard. There isn't a child on the steppe who doesn't know that speech, and it goes: “What grass we cannot burn, we will share.”

“That's how it came out when the Voice repeated it,” says Borric. “She was only a slip of a girl, Sefa Morrun. I told her she'd got it the wrong way round. She told me my knots were loose.” He winds the cord up again, very carefully. “They weren't.”`],
        question: "What did Sefa do twenty years ago?",
        choices: [
          { text: "She changed the words, and a threat became a promise.", ok: true, result: "He said that he would burn the grass. She told them that he would share it. And they believed her, and there were twenty years of peace. But Ilka Renn had learnt the first speech, the real one. If she had said it aloud, everything would have fallen down. The note sent her across the salt." },
          { text: "She forgot the speech and invented a new one.", ok: false, result: "She only moved two words, and she knew what she was doing: he said that he would burn the grass, and she told them that he would share it. And there were twenty years of peace. But Ilka Renn had learnt the real speech, and she was going to say it aloud. The note sent her across the salt." },
          { text: "She repeated it well, and Borric's knots are wrong.", ok: false, result: "Borric made the knots while the man was speaking. She moved two words on purpose: he said that he would burn the grass, and she told them that he would share it. And there were twenty years of peace. But Ilka Renn had learnt the real speech. The note sent her across the salt." },
        ] },
      { type: "read", at: "white_pan", title: "A tent on the salt", npc: { name: "Ilka Renn", sprite: "npc_ilka" }, go: "Cross the salt and look for Ilka Renn",
        text: [`On the other side of the salt there is one tent, with food and water for a month. A young woman comes out. It is Ilka Renn, and she is alive, and furious.

“I was told to wait here for the Tavhai chief,” she says. “That was four days ago! They said that she was coming tomorrow. They say it every day. Then somebody untied my horse.

“I've got the speech in my head, and nobody to say it to. Do you want to hear it? ‘What we can't share, we will burn.’ It isn't very friendly, is it?”`,
        `There is one tent on the other side of the salt, with food and water for a month. A young woman looks out. It is Ilka Renn, alive, healthy and very angry.

“They told me to wait here for the Tavhai chief!” she says. “That was four days ago! And then somebody let my horse go.

“I have had this speech in my head for a week, and there is nobody to hear it. Do you want to hear it? ‘What we cannot share, we will burn.’” She stops. “It isn't very friendly, is it? I had never really listened to it.”`,
          `There's a single tent on the far side, with food and water enough for a month. A young woman puts her head out. It's Ilka Renn, alive, well, and in a towering rage.

“I was told to wait here for the Tavhai chief!” she says. “Four days ago! Tomorrow, they keep telling me, she'll be here tomorrow. And then some kind soul untied my horse.

“I've had this speech going round my head for a week, and nobody to say it to. Do you want it? ‘What we cannot share, we will burn.’” She stops. “It isn't actually very friendly, is it? I hadn't really listened to it before.”`],
        question: "What did Sefa Morrun want?",
        choices: [
          { text: "To keep Ilka away, safe, until the truce was renewed without her.", ok: true, result: "Food for a month, clean water, and no guard. She didn't want to hurt anybody. She has done all of this for one reason: to keep a lie alive that has kept everybody else alive. You take Ilka up behind you, and you ride to the Oath Ring." },
          { text: "To kill Ilka.", ok: false, result: "With food for a month and clean water? She only wanted to keep her away until the truce was renewed. She has done all of this for one reason: to keep a lie alive that has kept everybody else alive. You take Ilka up behind you, and you ride to the Oath Ring." },
          { text: "To start a new war.", ok: false, result: "It is the opposite: the real speech would start a war, so she kept Ilka away from everybody until the truce was renewed. She has kept a lie alive that has kept everybody else alive. You take Ilka up behind you, and you ride to the Oath Ring." },
        ] },
      { type: "choose", at: "oath_ring", save: "sefa", go: "Meet Sefa Morrun at the Oath Ring", npc: SEFA,
        text: [`Sefa Morrun is waiting in the Oath Ring, alone. She isn't young any more. She looks at Ilka, and her face relaxes.

“You found her. Good,” she says. “I was going to go myself tomorrow. I'm not proud of it.

“He said that he would burn the grass. There were six thousand people in this field, and all of them had swords. I was nineteen. I opened my mouth, and that isn't what came out. That is my whole crime.”

The two clans are coming. They will ask you what happened. A truce made of a lie can break, but a truce is a truce.`,
        `Sefa Morrun, the Voice of the Truce, is standing alone in the Oath Ring. When she sees Ilka behind you, she looks relieved.

“You have found her. Good,” she says. “I am not proud of what I did.

“Twenty years ago the old chief said that he would burn everything. There were six thousand people with weapons, waiting to hear what he had said. I was nineteen years old. I opened my mouth, and something different came out. That is my whole crime.”

The clans are coming. A peace that is built on a lie might not last. However, it has lasted for twenty years.`,
          `Sefa Morrun is alone in the Oath Ring, and no longer young. When she sees Ilka behind you, her shoulders come down by about an inch.

“You've found her. Good. I'd have gone myself tomorrow,” she says. “I'm not proud of it.

“He said he'd burn the lot. There were six thousand people standing in this field, every one of them armed, waiting to be told what he'd said. I was nineteen years old. I opened my mouth, and something else came out. There you have it. That's the whole crime.”

You can hear the clans coming. They'll want to know what happened. A peace that rests on a lie may not hold for ever. Then again, it's held for twenty years.`],
        question: "What do you tell the clans?",
        choices: [
          { id: "tell", text: "The truth, all of it. They must choose with open eyes.", result: "You say it aloud, in the Ring. It is very quiet afterwards. Then Corva Tavhai says: “So for twenty years we have kept a promise that nobody made.” “We kept it well,” says Maelis Orrun. They swear a new one that night. It takes nine hours and there is a lot of shouting, and every word of it is their own.", gift: { shards: 5 } },
          { id: "hush", text: "That Ilka got lost in the salt, and that the speech is the one they know.", result: "“It was said, and it is so,” says Sefa Morrun, and her voice isn't quite steady. The truce is renewed in ten minutes. Ilka looks at you all the way back to the post. “So that's how it's done,” she says at last. You don't know if she is angry or if she is learning.", gift: { items: ["amulet"] } },
        ] },
    ],
    reward: { xp: 175, shards: 7, items: ["scroll", "amulet"], piece: "steppe_ring", best: ["potion"] },
  },

  m07_4: {
    code: "M07-4", bestAt: 6, title: "The Broken Truce", kind: "The attacks without a flag", minutes: 15, after: ["m07_1", "m07_2", "m07_3"],
    about: "Somebody is attacking both clans, without a flag. Find out who gives the orders.",
    intro: [`Hunter,

The attacks in Tarn Ovoy are worse. Last night they burned a barn in the blue camp, and an hour later another one near the red fort. The attackers wear no colours. They take no gold.

Each clan thought that it was the other. Now they know that it isn't, and that is almost worse.

Both chiefs have asked for you, by name. They want you to find the person who gives the orders.

Begin in the red fort, where the people who saw the attacks are waiting. Each of them will tell you something different. Look for the thing that they all say.`,
      `Hunter,

Things are getting worse in Tarn Ovoy. Last night somebody burned a barn, a farm building, in the horse camp, and an hour later another one near the red fort. The attackers carry no flag, they ask for nothing and they don't even take the gold.

At first each clan thought that the other one had done it. Now they know that this is not possible, and they are more afraid than before.

Both chiefs have asked for you, which is the first thing that they have ever asked for together. Somebody is giving orders to the attackers. Find out who it is.

The people who saw something are waiting in the red fort. Their stories will all be different, so look for the part that is the same in all of them.`,
          `Hunter,

It's getting worse in Tarn Ovoy. A barn went up in the blue camp last night, and before the hour was out there was another alight below the red fort. No colours, no demands. They don't even take the gold.

To begin with each clan was convinced that it was the other. They've since worked out that it can't be, and I'm told that nobody has slept as well since.

Both chiefs want you, and asked for you by name, which I believe is the first request they've ever made jointly. Somebody's giving the orders. Find out who.

They've gathered everyone who saw anything in the red fort. You'll get as many stories as there are people. What you're after is the bit that doesn't change.`],
    steps: [
      { type: "read", at: "tavhai_fort", flag: "promises", title: "What the witnesses said", npc: { name: "Borric, keeper of the knots", sprite: "npc_borric" }, go: "Listen to the witnesses in the red fort",
        text: [`Three people saw the leader of the attacks:
A HERDER said that he was a knight in black iron, as tall as a tower.
A CHILD said that he never got off his horse.
A COOK said that he never spoke. The voice came from lower down.

“There is something else,” says old Borric. “He shouted old words. I know them. In the war our chiefs told three hundred war horses: ‘You will be free. The grass will be yours.’ I was there. It wasn't ‘perhaps’, and it wasn't ‘some of you’.”`,
        `Three people saw the leader of the attackers. A herder says that he was a knight in black iron, as big as a tower. A child says that he never got off his horse. A cook, who was hiding under a table, says that the voice seemed to come from lower down.

“And I will tell you something else,” says old Borric. “I have heard those words before. In the war, both chiefs spoke to their three hundred war horses and made them a promise. ‘You will be free,’ they said, ‘and the grass will be yours.’ I tied the knots.”`,
          `Three people got a good look at whoever was leading. A herder said he was a knight in black iron, big as a tower. A child said he never once got down from his horse. A cook, who'd been under a table at the time, said it was funny, but the voice seemed to come from lower down.

“And I'll tell you another thing,” says old Borric. “I knew the words. They weren't meant for us, not to begin with. Back in the war, both chiefs stood up in front of the war horses, three hundred of them, and gave them their word. ‘You will be free,’ they said, ‘and the grass will be yours.’ No ifs, no maybes. I tied the knots.”`],
        question: "What did the chiefs promise in the war?",
        choices: [
          { text: "They told the horses that they would be free and that the grass would be theirs.", ok: true, result: "“Will” becomes “would”, “yours” becomes “theirs”, and nothing gets lost. “That is it,” says Borric. “Remember it like that. Somebody out there does.” The gold for the attacks must come from somewhere. In Hireling Row they always know who is paying." },
          { text: "They told the horses that some of them might be free.", ok: false, result: "“It wasn't ‘perhaps’, and it wasn't ‘some of you’!” says Borric. “If you say that to the wrong ears, you will burn.” You can come back and listen again. Now, the gold must come from somewhere. In Hireling Row they always know who is paying." },
          { text: "They asked the horses if they wanted some grass.", ok: false, result: "Borric closes his eyes for a moment. “Not a question,” he says. “A promise.” You can come back and listen again. Now, the gold must come from somewhere. In Hireling Row they always know who is paying." },
        ] },
      { type: "talk", at: "hireling_row", npc: BRASK, go: "Find out who is paying, in Hireling Row",
        scene: "At a small fire in Hireling Row, among the tents of the mercenaries. Sergeant Holl refused to work for the person behind the attacks. The player wants to know who gives the orders, how and where.",
        open: ["An old sergeant is peeling potatoes with a sword. Half of the tents behind him are empty. “If you want to buy an army, you're late,” he says. “Somebody else has bought it.”",
          "An old sergeant, a leader of soldiers, is cutting potatoes with his sword. Half of the tents behind him are empty. “If you want an army, you are too late,” he says. “Somebody else has taken it.”",
          "An old sergeant is peeling potatoes with what used to be a very good sword. Half the tents behind him are empty. “If you're after an army, you've missed it,” he says. “Somebody got in first.”"],
        goals: [
          { id: "who", text: "Ask who gives the orders", rule: "The player has asked who pays, who gives the orders, or who it is." },
          { id: "told", text: "Ask what the soldiers were told to do", rule: "The player has asked what the soldiers were told or ordered to do." },
          { id: "where", text: "Ask where they meet", rule: "The player has asked where the meeting place, the stable or the leader is." },
        ],
        script: [
          { say: ["“They left a month ago. Good pay, bad smell.”", "“They all left a month ago. The money was good, but I didn't like the rest.”",
          "“Went off a month back, the lot of them. The money was good. I didn't care for the rest of it.”"], options: {
            easy: [
              { text: "“Who gives them their orders?”", ok: true, why: "When “who” is the subject, no “do”: “Who gives…?”" },
              { text: "“Who does give them their orders?”", ok: false, why: "“Who” is the subject here: “Who gives them their orders?”" },
              { text: "“Who gives to them their orders?”", ok: false, why: "“Give” somebody something, without “to”: “gives them their orders”." }],
            mid: [
              { text: "“Do you know who it is that gives them their orders?”", ok: true, why: "Inside a question, “who it is” keeps the normal order." },
              { text: "“Do you know who is it that gives them their orders?”", ok: false, why: "After “Do you know” we don't change the order: “who it is”." },
              { text: "“Do you know who gives to them their orders?”", ok: false, why: "We say “give them something”, without “to”." }],
            full: [
              { text: "“Did you ever find out who was behind it?”", ok: true, why: "“Be behind” something, and normal word order after “find out”." },
              { text: "“Did you ever find out who was it behind?”", ok: false, why: "Normal order in an indirect question: “who was behind it”." },
              { text: "“Did you ever knew who was behind it?”", ok: false, why: "After “did”, the simple verb. And to discover something is “find out”." }] } },
          { say: ["“Nobody has seen him. It's always at night, in a dark stable. There's only a voice.”", "“Nobody has ever seen him. They always meet after dark, in a stable, and they only hear a voice.”",
          "“That's just it, nobody's laid eyes on him. It's always after dark, always in a stable, and all you get is a voice.”"], options: {
            easy: [
              { text: "“What did the voice tell them to do?”", ok: true, why: "An order: “tell” + person + “to” + verb." },
              { text: "“What did the voice tell them that they do?”", ok: false, why: "For an order: “tell them to do”." },
              { text: "“What did the voice say them to do?”", ok: false, why: "For orders to a person, “tell”: “What did it tell them to do?”" }],
            mid: [
              { text: "“What were they told to do?”", ok: true, why: "“Be told to” + verb is a passive form for orders." },
              { text: "“What were they told do?”", ok: false, why: "The pattern is “told to do”." },
              { text: "“What did they told to do?”", ok: false, why: "For orders that they received we say “What were they told…?”" }],
            full: [
              { text: "“And what were they under orders to do, exactly?”", ok: true, why: "“Be under orders to” + verb: soldiers' English." },
              { text: "“And what were they below orders of doing, exactly?”", ok: false, why: "The phrase is “under orders to do”." },
              { text: "“And what were they ordered doing, exactly?”", ok: false, why: "“Order” somebody “to do” something: “What were they ordered to do?”" }] } },
          { say: ["“To burn the barns, and not to touch the gold. And to leave the horses' doors open. Always.”", "“Burn the barns, don't touch the gold, and open the doors for the horses first. The voice repeated that part about the horses.”",
          "“Burn the barns, leave the gold where it lies, and be sure to let the horses out first. It was very particular about the horses.”"], options: {
            easy: [
              { text: "“Can you tell me where the stable is?”", ok: true, why: "After “can you tell me”, normal word order: “where the stable is”." },
              { text: "“Can you tell me where is the stable?”", ok: false, why: "Inside another question: “where the stable is”." },
              { text: "“Can you explain me where the stable is?”", ok: false, why: "“Explain” something “to” somebody. Here: “Can you tell me…?”" }],
            mid: [
              { text: "“Could you tell me where this stable is?”", ok: true, why: "Inside a polite question the verb goes at the end: “where it is”." },
              { text: "“Could you tell me where is this stable?”", ok: false, why: "After “Could you tell me” the order is normal." },
              { text: "“Could you tell to me where this stable is?”", ok: false, why: "“Tell me”, without “to”." }],
            full: [
              { text: "“You wouldn't happen to know where this stable is?”", ok: true, why: "“You wouldn't happen to know…?”: the most polite question in English." },
              { text: "“You wouldn't happen to know where is this stable?”", ok: false, why: "Normal word order: “where this stable is”." },
              { text: "“You wouldn't happen knowing where this stable is?”", ok: false, why: "“Happen to” + verb: “happen to know”." }] } },
        ],
        end: ["“The Palisade of Nine Gates,” says the sergeant. “I was asked too. I said no. It told me that a promise was only a noise. I have been a soldier for forty years, and I didn't like that.” He gives you a potato. “Look in the Burnt Stockade first. They left in a hurry.”",
          "“At the Palisade of Nine Gates, the old fort,” says the sergeant. “They asked me to go, but I said no. The voice said that a promise is only a noise that people make. I have been a soldier for forty years, and I didn't like that.” He gives you a potato. “Go to the Burnt Stockade on your way. They left it in a hurry.”",
          "“Nine Gates,” says the sergeant. “The old palisade. They asked me along, you know. I turned it down. It told me a promise was just a noise that people make, and forty years a soldier or not, I found I didn't care for that.” He hands you a potato. “Try the Burnt Stockade on your way. They left it in a hurry.”"],
        fail: "“Forty years,” says the sergeant to the potato, “and they still send me people who can't ask a question.”" },
      { type: "read", at: "burnt_stockade", flag: "strap", title: "An order in the ashes", prop: "ui_read", go: "Search the Burnt Stockade",
        text: [`Between the black posts you find a piece of paper with one side burnt. It is an order for the soldiers who look after the leader's armour:

“We were told to check the straps every night. There are four. The two on the neck are only for show. The right one under the belly is new. The LEFT one under the belly is old, and it carries all the weight. He told us not to pull it. He told us that twice.”

The ashes are full of the marks of hooves. There isn't one mark of a boot that could belong to a knight.`,
        `Between the black posts you find a paper that is partly burnt. It was written for the person who looks after the leader's armour:

“He says that we must check the straps every night. There are four. The two at the neck are only for decoration. There are two under the belly. The right one is new. The left one is very old, and all the armour hangs from it. They told us twice not to pull that one.”

There are enormous marks of hooves in the ash, but you can't find the print of a single boot.`,
          `Among the black posts you find a sheet of paper, singed down one side. It was meant for whoever sees to the leader's armour:

“We're to go over the straps every night, he says. Four of them. The pair at the neck are nothing but decoration. Of the two under the belly, the right one's new. The left's as old as the hills, and the whole lot hangs from it. We were told not to go pulling at that one. We were told it twice.”

You look round at the ashes. There are hoofprints everywhere, enormous ones. What you can't find anywhere is the print of a knight's boot.`],
        question: "Which strap would you cut?",
        choices: [
          { text: "The left one, under the belly.", ok: true, result: "It is old, and everything hangs from it. You say it to yourself three times: left, under the belly. Then you think about the straps, and the belly, and the knight who never gets off his horse. Something here isn't the way people tell it. The gully is the shortest way." },
          { text: "The right one, under the belly.", ok: false, result: "That is the new one, and it carries nothing. You aren't quite sure of what you have read, and the wind has taken the paper behind the posts. You can come back and look for it. The gully is the shortest way." },
          { text: "One of the two on the neck.", ok: false, result: "Those are only for show. You aren't quite sure of what you have read, and the wind has taken the paper behind the posts. You can come back and look for it. The gully is the shortest way." },
        ] },
      { type: "fight", at: "wolfcut_gully", foes: [knight], go: "Cross Wolfcut Gully at night", text: "In the gully voices come back to you a little different. “Who is there?” you call. “Who is theirs?” says the rock. Then another voice answers, and it isn't the rock. A knight in black armour is standing on the path. He used to serve a lord. He stopped, he says. It was easy.", won: "“They told me that you would be tired,” says the knight, sitting down in the dust. “They told me that you would be alone,” he adds, and he seems to find that interesting. Behind the hill there are nine gates." },
      { type: "choose", at: "nine_gates", go: "Look inside the Palisade of Nine Gates", title: "The ninth gate", prop: "gate_red",
        text: [`Eight gates are closed. The ninth is open a little, and there is a red light behind it. You look through.

The knight is there, in the middle of the yard, on his enormous black horse. He is as tall as a tower. Soldiers are standing in front of him.

“TONIGHT BOTH CAMPS,” says the voice. “LET THE HORSES OUT FIRST.”

The knight hasn't moved. His helmet is open, and there is nothing in it. No face, no head. The armour is tied to the saddle with old rope, like a sack.

It is the horse that is speaking.`,
        `Eight of the gates are closed. The ninth one is a little open, and a red light is coming from inside.

The knight is in the middle of the yard, on an enormous black horse, and soldiers are standing in front of him.

“ATTACK BOTH CAMPS TONIGHT,” says the voice. “LET THE HORSES OUT FIRST.”

The knight has not moved. Then you see why. His helmet is open, and there is nothing inside it: no face and no head. The armour is tied to the horse with old ropes.

It is the horse that is talking.`,
          `Eight of the gates are shut. The ninth stands ajar, with a red glow behind it, and you put your eye to the gap.

There's the knight, in the middle of the yard, every bit as big as they said, on a black horse to match. A few dozen soldiers are lined up in front of him.

“BOTH CAMPS TONIGHT,” says the voice. “SEE THAT THE HORSES ARE OUT FIRST.”

The knight hasn't stirred. It takes you a moment to see why. His visor is up, and there's nothing behind it: no face, no head, only a bit of night sky. The whole suit has been lashed to the saddle with old rope, like a sack of oats.

It's the horse that's talking.`],
        question: "You know who gives the orders. What now?",
        choices: [
          { text: "Close the gate very quietly.", result: "It moves without a sound. You are ten steps away when the voice says, not very loud: “TELL THEM WHAT YOU SAW.” Then: “TELL THEM EXACTLY.” Nobody comes after you. Get ready, and come back when you feel strong enough." },
          { text: "“What did they promise you?”", result: "The soldiers turn round. The horse doesn't. “EVERYTHING,” it says. “ASK THEM.” You are already running, but nobody follows you, and you understand that you have been given a message. Get ready, and come back when you feel strong enough." },
        ] },
    ],
    reward: { xp: 255, shards: 11, items: ["potion", "aegis"], piece: "steppe_lance", best: ["amulet"] },
  },

  // Solo toca cuando la última misión ha dejado algo pendiente en la fortaleza.
  m07_5: {
    code: "M07-X", hunt: true, title: "They Said They Would", kind: "Boss hunt", minutes: 15, after: ["m07_4"], bestAt: 9,
    about: "Go back to the Palisade of Nine Gates and stop the attacks.",
    intro: [`Hunter,

You know now who is behind the attacks in Tarn Ovoy. You have told me, and I have told nobody, because I don't think that they would believe me.

There is nothing to find out this time. Go from Fourwinds Post to the Palisade of Nine Gates, and go in when you are ready.

If something was missing the last time, you can still look for it on the way. When you arrive, you will see a list of what helps you and what you don't have.

Take potions. Good luck.`,
      `Hunter,

You have told me who is behind the attacks in Tarn Ovoy. I have not told anybody, because I don't think that they would believe me.

This time there is nothing to investigate. Walk from Fourwinds Post to the Palisade of Nine Gates, and go in when you feel ready.

If there was something that you didn't manage to do last time, you can still do it on the way. When you arrive, you will see a list of the things that will help you and the things that you don't have.

Take some potions with you, and good luck.`,
          `Hunter,

You've told me who's behind the business in Tarn Ovoy. I've passed it on to nobody. I did try it out on my assistant, who asked whether I'd been sleeping.

There's nothing left to find out. Make your way up from Fourwinds Post to the Palisade of Nine Gates, and go in when you feel ready.

If there was anything you had to do without last time, it's still out there and worth a detour. When you arrive you'll see a list of what you have on your side and what you're missing.

Take potions. And good luck.`],
    steps: [{ type: "lair", at: "nine_gates", go: "Go to the Palisade of Nine Gates and stop the attacks" }],
    reward: { xp: 220, shards: 10, items: ["potion", "amulet"] },
  },
};

// Sucesos de los puntos de la estepa. Acertar da el premio; fallar cuesta algo de vida.
export const STEPPE_EVENTS = [
  { title: "A message for nobody", npc: "npc_wick", prize: { shards: 3 },
    text: ["A tired boy runs up to you. “My mother told me to tell the baker that she wanted three loaves. But I've forgotten who I must tell! What did she say?”",
      "A boy stops in front of you, very tired from running. “Mum told me to tell the baker that she would need three loaves,” he says, “but now I have forgotten who I have to tell.”",
          "A boy skids to a halt in front of you, out of breath. “Mum told me to tell the baker she'd be wanting three loaves,” he gasps, “only now I've forgotten who I'm meant to be telling.”"],
    question: "What do you say?",
    choices: [{ text: "“She told you to go to the baker.”", ok: true, result: "“The baker!” he shouts, and he runs off in the wrong direction. You turn him round. The baker's change, he decides, is yours." },
      { text: "“She told you to bake three loaves.”", ok: false, result: "He begins to cry, very loudly. He can't cook. His dog thinks that you have hurt him." },
      { text: "“She said that you were a baker.”", ok: false, result: "“Am I?” he says. He looks at his hands. You have changed a life today, and he kicks you in the leg." }] },
  { title: "Two riders, one bottle", prop: "ui_talk", prize: { items: ["potion"] },
    text: ["Two riders are fighting over a bottle. “He said I could have it!” says one. “I said you could HOLD it!” says the other. They both look at you.",
      "Two riders are arguing about a bottle. “You said that I could have it!” says one. “I said that you could HOLD it!” says the other. Then they see you.",
          "Two riders are having an argument over a bottle. “You said I could have it!” says one. “I said you could HOLD it!” says the other. They've noticed you, unfortunately."],
    question: "What do you tell them?",
    choices: [{ text: "“He only said that you could hold it. And you have held it.”", ok: true, result: "Nobody can argue with that. They are so tired of the bottle that they give it to you." },
      { text: "“He said that you could drink it.”", ok: false, result: "Nobody said that. Now there are three people in the fight, and you are the one in the middle." },
      { text: "“I didn't hear anything.”", ok: false, result: "“Then listen!” they say, and they both explain it to you, in both ears, for an hour." }] },
  { title: "The echo", npc: "standard_bearer", prize: { items: ["scroll"] },
    text: ["There is an old ghost in the grass. “I had a last message,” he says. “I told them that I was fine. Did they get it?” He looks quite worried.",
      "The ghost of an old soldier is standing in the long grass, holding his helmet. “I sent a message,” he says. “I told my family that I was perfectly fine. Do you know if they ever got it?”",
          "An old ghost is standing in the long grass, turning his helmet round in his hands. “I sent word,” he says. “I told them I was perfectly all right. You don't know whether they ever got it?”"],
    question: "What do you answer?",
    choices: [{ text: "“They did. They said that they were proud of you.”", ok: true, result: "He stands up very straight. “Did they?” he says. Where he was there is only grass now, and an old scroll." },
      { text: "“But you weren't fine.”", ok: false, result: "“No,” he says, and it gets very cold. He hadn't thought about it for a hundred years." },
      { text: "“Who are you?”", ok: false, result: "“I was hoping that you would tell me,” he says. You feel cold all afternoon." }] },
  { title: "The honest horse seller", npc: "npc_holl", prize: { shards: 3 },
    text: ["A man is selling a horse. “I never said that he was fast,” he tells you. “I said that he had never lost a race.” The horse is asleep.",
      "A man is selling a horse. “I am not saying that he is fast,” he says. “What I am saying is that he has never lost a race.” The horse is asleep.",
          "A man has a horse for sale. “Now, I'm not saying he's fast,” he tells you. “What I'm saying is, he's never lost a race.” The horse is asleep on its feet."],
    question: "What do you ask him?",
    choices: [{ text: "“Has he ever run in one?”", ok: true, result: "The man looks at you with great respect. “Three shards, and you don't repeat that question to anybody,” he says. You say that you won't." },
      { text: "“How much does he cost?”", ok: false, result: "Too much. You notice it when you try to wake him up, and he falls on your foot." },
      { text: "“Can I have two?”", ok: false, result: "“There's his brother,” says the man. The brother is awake. He bites." }] },
];
