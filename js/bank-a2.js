// Ejercicios de A2. Mismo formato que bank-a1.js (la segunda opción de los mc es siempre incorrecta).
export const A2 = [
  // Past simple
  ["a2-1", "Past simple", "mc", "We ___ to Rome last summer.", ["went"], ["went", "goed", "gone", "have go"], "Go is irregular: went.", "Go es irregular: went."],
  ["a2-2", "Past simple", "gap", "I ___ (buy) this jacket two weeks ago.", ["bought"], null, "Buy is irregular: bought.", "Buy es irregular: bought."],
  ["a2-3", "Past simple", "mc", "She ___ the email yesterday.", ["didn't send"], ["didn't send", "didn't sent", "don't sent", "not sent"], "Didn't + verb in the base form.", "Didn't + verbo en forma base."],
  ["a2-4", "Past simple", "error", "Did you saw the match last night?", ["Did you see the match last night?"], null, "After 'did' use the base form: see.", "Después de 'did' va la forma base: see."],
  ["a2-5", "Past simple", "gap", "Where ___ you born?", ["were"], null, "Be born uses 'be': Where were you born?", "'Nacer' es be born: Where were you born?"],
  ["a2-6", "Past simple", "gap", "It ___ (stop) raining an hour ago, so we can go out now.", ["stopped"], null, "Short verbs double the consonant: stop, stopped.", "Los verbos cortos doblan la consonante: stop, stopped."],
  ["a2-7", "Past simple", "mc", "There ___ a lot of people at the concert.", ["were"], ["were", "was be", "did be", "had"], "There were + plural in the past.", "There were + plural en pasado."],
  ["a2-8", "Past simple", "error", "I didn't went to work on Monday.", ["I didn't go to work on Monday.", "I did not go to work on Monday."], null, "Didn't + base form: didn't go.", "Didn't + forma base: didn't go."],
  ["a2-9", "Past simple", "gap", "What ___ you do last weekend?", ["did"], null, "Past questions use did.", "Las preguntas en pasado llevan did."],
  // Present continuous / simple
  ["a2-10", "Present continuous", "mc", "I usually walk to work, but this week I ___ the bus.", ["am taking"], ["am taking", "taking", "takes", "am take"], "A temporary situation: present continuous.", "Situación temporal: presente continuo."],
  ["a2-11", "Present continuous", "gap", "She ___ (stay) with her cousins until her flat is ready.", ["is staying", "'s staying"], null, "Temporary: present continuous.", "Temporal: presente continuo."],
  ["a2-12", "Present continuous", "error", "I am knowing the answer.", ["I know the answer."], null, "Know, want, like, need… are not used in the continuous.", "Know, want, like, need… no se usan en continuo."],
  ["a2-13", "Present continuous", "mc", "This soup ___ delicious!", ["tastes"], ["tastes", "taste", "are tasting", "tasting"], "Taste describes a state here: present simple.", "Taste aquí es un estado: presente simple."],
  ["a2-14", "Present continuous", "gap", "Why ___ you laughing? It isn't funny.", ["are"], null, "Question: are + you + -ing.", "Pregunta: are + you + -ing."],
  // Future forms
  ["a2-15", "Future forms", "mc", "Look at those black clouds! It ___ rain.", ["is going to"], ["is going to", "goes to", "going to", "is going"], "Prediction with evidence: be going to.", "Predicción con pruebas a la vista: be going to."],
  ["a2-16", "Future forms", "gap", "We ___ (visit) my grandparents next weekend. It's all planned.", ["are going to visit", "are visiting", "'re going to visit", "'re visiting"], null, "Plans: be going to, or the present continuous.", "Planes: be going to o presente continuo."],
  ["a2-17", "Future forms", "mc", "The bags are heavy. I ___ you.", ["'ll help"], ["'ll help", "'ll to help", "helping", "am help"], "An offer made at the moment of speaking: will.", "Ofrecimiento que decides al hablar: will."],
  ["a2-18", "Future forms", "error", "I will to call you tomorrow.", ["I will call you tomorrow.", "I'll call you tomorrow."], null, "Will + verb without 'to'.", "Will + verbo sin 'to'."],
  ["a2-19", "Future forms", "gap", "Don't worry, you ___ (not / fail) the exam. You're ready.", ["won't fail", "will not fail"], null, "Prediction: won't + verb.", "Predicción: won't + verbo."],
  // Conditionals
  ["a2-20", "Conditionals", "mc", "If you ___ ice, it melts.", ["heat"], ["heat", "heats", "will to heat", "heating"], "Always true: if + present, present.", "Siempre es verdad: if + presente, presente."],
  ["a2-21", "Conditionals", "gap", "If it rains tomorrow, we ___ (stay) at home.", ["will stay", "'ll stay"], null, "First conditional: if + present, will + verb.", "Primer condicional: if + presente, will + verbo."],
  ["a2-22", "Conditionals", "error", "If I will have time, I'll call you.", ["If I have time, I'll call you.", "If I have time, I will call you."], null, "No 'will' after 'if'.", "Después de 'if' no va 'will'."],
  ["a2-23", "Conditionals", "mc", "You'll miss the bus if you ___.", ["don't hurry"], ["don't hurry", "won't to hurry", "not hurry", "doesn't hurry"], "If + present simple, also in the negative.", "If + presente simple, también en negativo."],
  ["a2-24", "Conditionals", "gap", "What will you do if she ___ (not / come)?", ["doesn't come", "does not come"], null, "If + present simple.", "If + presente simple."],
  // Comparatives
  ["a2-25", "Comparatives", "mc", "My new phone is ___ than my old one.", ["better"], ["better", "more good", "gooder", "more better"], "Good, better, the best.", "Good, better, the best."],
  ["a2-26", "Comparatives", "gap", "This is the ___ (expensive) restaurant in the city.", ["most expensive"], null, "Long adjectives: the most + adjective.", "Adjetivos largos: the most + adjetivo."],
  ["a2-27", "Comparatives", "error", "Today is more hot than yesterday.", ["Today is hotter than yesterday.", "It is hotter today than yesterday."], null, "Short adjectives take -er: hotter.", "Los adjetivos cortos llevan -er: hotter."],
  ["a2-28", "Comparatives", "mc", "My brother isn't as tall ___ me.", ["as"], ["as", "than", "that", "like"], "Not as + adjective + as.", "Not as + adjetivo + as."],
  ["a2-29", "Comparatives", "gap", "Sunday is the ___ (busy) day of the week for us.", ["busiest"], null, "Busy, busier, the busiest.", "Busy, busier, the busiest."],
  // Quantifiers
  ["a2-30", "Quantifiers", "mc", "We haven't got ___ time. Hurry up!", ["much"], ["much", "many", "a few", "few of"], "Much + uncountable noun.", "Much + incontable."],
  ["a2-31", "Quantifiers", "mc", "How ___ eggs do we need for the cake?", ["many"], ["many", "much", "any", "lot"], "Many + plural noun.", "Many + plural."],
  ["a2-32", "Quantifiers", "gap", "I'd like ___ water, please. (not 'any')", ["some", "a little"], null, "Use some in offers and requests.", "En ofrecimientos y peticiones se usa some."],
  ["a2-33", "Quantifiers", "error", "I don't have some money.", ["I don't have any money.", "I haven't got any money."], null, "Negative sentences use any.", "En frases negativas se usa any."],
  ["a2-34", "Quantifiers", "mc", "She has got a ___ of friends in Bristol.", ["lot"], ["lot", "many", "much", "few"], "A lot of + noun.", "A lot of + nombre."],
  // Articles
  ["a2-35", "Articles", "mc", "My sister plays ___ piano very well.", ["the"], ["the", "at", "in", "to"], "Play the + instrument.", "Play the + instrumento."],
  ["a2-36", "Articles", "error", "I have lunch with the my colleagues.", ["I have lunch with my colleagues."], null, "No article before my, your, his…", "No se pone artículo delante de my, your, his…"],
  ["a2-37", "Articles", "gap", "I saw a film last night. ___ film was about a chess player.", ["The"], null, "First time: a. Second time: the.", "La primera vez: a. La segunda: the."],
  ["a2-38", "Articles", "error", "The last year we moved to a new office.", ["Last year we moved to a new office.", "We moved to a new office last year."], null, "Last year, next week… have no 'the'.", "Last year, next week… van sin 'the'."],
  // Word order
  ["a2-39", "Word order", "error", "She speaks very well English.", ["She speaks English very well.", "She speaks very good English."], null, "Verb + object + how.", "Verbo + objeto + cómo."],
  ["a2-40", "Word order", "mc", "Is the coffee ___ to drink?", ["cool enough"], ["cool enough", "enough cool", "enough of cool", "cool too"], "Adjective + enough.", "Adjetivo + enough."],
  ["a2-41", "Word order", "error", "Yesterday was raining all day.", ["Yesterday it was raining all day.", "It was raining all day yesterday.", "Yesterday it rained all day.", "It rained all day yesterday."], null, "The verb always needs a subject: it was raining.", "El verbo siempre necesita sujeto: it was raining."],
  ["a2-42", "Word order", "mc", "He gave ___ for my birthday.", ["me a book"], ["me a book", "a book me", "to me book", "book me a"], "Give + person + thing.", "Give + persona + cosa."],
  ["a2-43", "Word order", "error", "I drink usually tea in the afternoon.", ["I usually drink tea in the afternoon.", "Usually I drink tea in the afternoon.", "In the afternoon I usually drink tea."], null, "Usually goes before the main verb.", "Usually va delante del verbo principal."],
  // Pronouns and possessives
  ["a2-44", "Pronouns and possessives", "mc", "This umbrella isn't mine. Is it ___?", ["yours"], ["yours", "your", "you", "you's"], "No noun after it: mine, yours, hers…", "Si no hay nombre detrás: mine, yours, hers…"],
  ["a2-45", "Pronouns and possessives", "gap", "He cut ___ with a knife while he was cooking.", ["himself"], null, "He does it to himself: reflexive pronoun.", "Se lo hace a sí mismo: pronombre reflexivo."],
  ["a2-46", "Pronouns and possessives", "mc", "There's ___ at the door. Can you open it?", ["somebody"], ["somebody", "some body of", "anything", "nobody's"], "Somebody = one person, we don't know who.", "Somebody = alguien."],
  ["a2-47", "Pronouns and possessives", "error", "She washes the hands before lunch.", ["She washes her hands before lunch.", "Before lunch she washes her hands."], null, "Parts of the body take my, your, her…", "Las partes del cuerpo llevan my, your, her…"],
  // Questions
  ["a2-48", "Questions", "mc", "Who ___ this cake? It's delicious!", ["made"], ["made", "did made", "does made", "making"], "When 'who' is the subject there is no 'did'.", "Si 'who' es el sujeto no se usa 'did'."],
  ["a2-49", "Questions", "gap", "How ___ does it take to get to the airport? About an hour.", ["long"], null, "How long…? asks about time.", "How long…? pregunta la duración."],
  ["a2-50", "Questions", "error", "Why you didn't call me?", ["Why didn't you call me?"], null, "Why + didn't + subject + verb.", "Why + didn't + sujeto + verbo."],
  ["a2-51", "Questions", "gap", "What ___ your new boss like? She's friendly but serious.", ["is", "'s"], null, "What is he/she like? = describe the person.", "What is he/she like? = ¿cómo es?"],
  ["a2-52", "Questions", "mc", "How often ___ your parents?", ["do you see"], ["do you see", "you see", "does you see", "are you see"], "How often + do + subject + verb.", "How often + do + sujeto + verbo."],
  // Modals
  ["a2-53", "Modals", "mc", "You look ill. You ___ see a doctor.", ["should"], ["should", "should to", "ought", "are should"], "Should + verb gives advice.", "Should + verbo da un consejo."],
  ["a2-54", "Modals", "gap", "Tomorrow is a holiday, so I ___ (not / have to) get up early.", ["don't have to", "do not have to"], null, "Don't have to = it isn't necessary.", "Don't have to = no hace falta."],
  ["a2-55", "Modals", "mc", "She ___ work on Saturdays because the shop is open.", ["has to"], ["has to", "have to", "must to", "hasn't"], "He/she/it + has to.", "Con he/she/it: has to."],
  ["a2-56", "Modals", "error", "You must to wear a helmet.", ["You must wear a helmet.", "You have to wear a helmet."], null, "Must + verb without 'to'.", "Must + verbo sin 'to'."],
  ["a2-57", "Modals", "gap", "When I was five, I ___ swim, but I couldn't ride a bike.", ["could"], null, "Could is the past of can.", "Could es el pasado de can."],
  // Prepositions
  ["a2-58", "Prepositions", "mc", "I'm not very good ___ maths.", ["at"], ["at", "in of", "on", "to"], "Good at + subject or activity.", "Good at + materia o actividad."],
  ["a2-59", "Prepositions", "gap", "We're waiting ___ the bus.", ["for"], null, "Wait for + something.", "Wait for + algo."],
  ["a2-60", "Prepositions", "mc", "The bank is ___ the post office and the bakery.", ["between"], ["between", "middle", "among of", "through"], "Between two things.", "Between = entre dos cosas."],
  ["a2-61", "Prepositions", "error", "It depends of the weather.", ["It depends on the weather."], null, "Depend on, not 'of'.", "Depend on, no 'of'."],
  ["a2-62", "Prepositions", "gap", "She arrived ___ the station at half past six.", ["at"], null, "Arrive at a place, arrive in a city or country.", "Arrive at un sitio, arrive in una ciudad o país."],
  // Collocations
  ["a2-63", "Collocations", "mc", "Can I ___ a photo of you?", ["take"], ["take", "make", "do", "put"], "Take a photo.", "'Hacer una foto' es take a photo."],
  ["a2-64", "Collocations", "mc", "Everybody ___ mistakes when they learn a language.", ["makes"], ["makes", "does", "do", "has done of"], "Make a mistake.", "'Cometer errores' es make mistakes."],
  ["a2-65", "Collocations", "gap", "It's your turn to ___ the washing-up.", ["do"], null, "Do the washing-up, do the shopping, do homework.", "Do the washing-up, do the shopping, do homework."],
  ["a2-66", "Collocations", "mc", "We ___ a great time at the beach yesterday.", ["had"], ["had", "passed", "spent", "did"], "Have a great time.", "'Pasarlo genial' es have a great time."],
  ["a2-67", "Collocations", "mc", "I usually ___ the shopping on Saturday morning.", ["do"], ["do", "make", "have", "go"], "Do the shopping.", "'Hacer la compra' es do the shopping."],
  // Phrasal verbs
  ["a2-68", "Phrasal verbs", "mc", "It's dark in here. Can you turn ___ the light?", ["on"], ["on", "up of", "in", "to"], "Turn on = start a machine or a light.", "Turn on = encender."],
  ["a2-69", "Phrasal verbs", "gap", "I get ___ at seven and have a shower.", ["up"], null, "Get up = leave your bed.", "Get up = levantarse."],
  ["a2-70", "Phrasal verbs", "mc", "I'm ___ my glasses. Have you seen them?", ["looking for"], ["looking for", "looking", "searching to", "looking to"], "Look for = try to find.", "Look for = buscar."],
  ["a2-71", "Phrasal verbs", "gap", "It's cold outside. Put ___ your coat.", ["on"], null, "Put on clothes = start wearing them.", "Put on = ponerse (ropa)."],
  // Gerund vs infinitive
  ["a2-72", "Gerund vs infinitive", "mc", "I want ___ a new job this year.", ["to find"], ["to find", "finding", "find", "that I find"], "Want + to + verb.", "Want + to + verbo."],
  ["a2-73", "Gerund vs infinitive", "gap", "Do you enjoy ___ (cook)?", ["cooking"], null, "Enjoy + -ing.", "Enjoy + -ing."],
  ["a2-74", "Gerund vs infinitive", "error", "I went to the shop for buy some bread.", ["I went to the shop to buy some bread."], null, "To + verb gives the reason, not 'for'.", "Para decir 'para' + verbo se usa to + verbo, no 'for'."],
  // Linking words
  ["a2-75", "Linking words", "mc", "I was tired, ___ I went to bed early.", ["so"], ["so", "because of", "although of", "for"], "So introduces the result.", "So introduce la consecuencia."],
  ["a2-76", "Linking words", "gap", "She didn't come to work ___ she was ill.", ["because", "as", "since"], null, "Because + reason.", "Because + motivo."],
  // Everyday vocabulary
  ["a2-77", "Everyday vocabulary", "mc", "Can I ___ your pen? I'll give it back in a minute.", ["borrow"], ["borrow", "lend", "let", "leave"], "Borrow = take for a short time. Lend = give for a short time.", "Borrow = pedir prestado. Lend = prestar."],
  ["a2-78", "Everyday vocabulary", "mc", "The film was so ___ that I fell asleep.", ["boring"], ["boring", "bored", "bore", "boredom"], "Boring describes the thing. Bored is how you feel.", "Boring = aburrido (la cosa). Bored = cómo te sientes."],
  ["a2-79", "Everyday vocabulary", "error", "I lost the bus this morning.", ["I missed the bus this morning.", "This morning I missed the bus."], null, "Miss a bus, a train or a flight.", "'Perder' un autobús o un vuelo es miss."],
  ["a2-80", "Everyday vocabulary", "mc", "He ___ me a funny story last night.", ["told"], ["told", "said", "spoke", "talked"], "Tell + person + story.", "Tell + persona + historia."],
];

export const DECK_A2 = [
  ["to borrow", "pedir prestado", "Can I borrow your charger?"], ["to lend", "prestar", "She lent me her car."], ["luggage", "equipaje", "Our luggage is in the taxi."],
  ["to forget", "olvidar", "Don't forget your passport."], ["crowded", "abarrotado", "The train was very crowded."], ["to miss", "perder (un tren), echar de menos", "We missed the last train."],
  ["receipt", "recibo, tique", "Keep the receipt, please."], ["to try on", "probarse (ropa)", "Can I try on these jeans?"], ["healthy", "sano, saludable", "Fruit is healthy."],
  ["to look after", "cuidar", "I look after my nephew on Fridays."], ["journey", "viaje, trayecto", "The journey takes three hours."], ["angry", "enfadado", "My boss was angry this morning."],
  ["to grow up", "crecer, criarse", "I grew up in a small town."], ["useful", "útil", "This app is really useful."], ["to arrive", "llegar", "They arrived late."],
  ["meal", "comida", "It was a wonderful meal."], ["to feel like", "apetecer", "I don't feel like going out."], ["busy", "ocupado", "I'm very busy this week."],
  ["to save", "ahorrar, guardar", "We're saving money for a holiday."], ["noisy", "ruidoso", "Our street is too noisy at night."],
];
export const PROMPTS_EASY = [
  "Write five sentences about your day: what time you get up, what you eat and what you do after work.",
  "Describe your home. How many rooms are there? What is your favourite place in it?",
  "Write about your last weekend in five sentences. Use the past.",
  "Describe a person in your family: age, job, personality and what they like.",
  "What are you going to do next weekend? Write five sentences.",
  "Compare your town with a town you visited. Which one is bigger, quieter or cheaper?",
  "Write a short message to a friend. Invite them to dinner and say where and when.",
  "Write about a film you like. What is it about, and why do you like it?",
];
