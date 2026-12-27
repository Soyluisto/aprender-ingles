// Lecciones cortas de los temas de A1-A2 y de los que solo aparecen en C2. Mismo formato que lessons.js.
export const BASIC_LESSONS = [
  {
    id: "to-be", emoji: "🌱", title: "Verb to be: soy, estoy, tengo", topics: ["Verb to be", "There is / there are"],
    summary: "Am, is, are, y por qué la edad, el hambre y el frío van con be. También there is / there are.",
    body: `
<table class="lesson"><tr><th>Afirmación</th><th>Negación</th><th>Pregunta</th></tr>
<tr><td>I <b>am</b> (I'm)</td><td>I'm not</td><td>Am I…?</td></tr>
<tr><td>he / she / it <b>is</b> ('s)</td><td>isn't</td><td>Is she…?</td></tr>
<tr><td>you / we / they <b>are</b> ('re)</td><td>aren't</td><td>Are they…?</td></tr></table>
<h4>Cosas que en español van con tener o hacer</h4>
<div class="ex">I am 34. <span>Tengo 34 años.</span></div>
<div class="ex">Are you hungry? <span>¿Tienes hambre?</span></div>
<div class="ex">It's cold today. <span>Hoy hace frío.</span></div>
<div class="warn">El sujeto va siempre: ❌ <s>Is very easy</s> → ✅ <b>It</b> is very easy.</div>
<h4>Hay = there is / there are</h4>
<p><b>There is</b> con singular o incontable, <b>there are</b> con plural. En la pregunta se da la vuelta: <i>Is there a bank near here?</i></p>
<div class="warn">❌ <s>Have many shops</s> → ✅ There are many shops.</div>`,
  },
  {
    id: "present-simple", emoji: "📆", title: "Present simple: rutinas y verdades", topics: ["Present simple"],
    summary: "La -s de he/she/it, y do/does para negar y preguntar.",
    body: `
<p>Para lo que pasa <b>siempre o a menudo</b>.</p>
<table class="lesson"><tr><th></th><th>I / you / we / they</th><th>he / she / it</th></tr>
<tr><td>Afirmación</td><td>I work</td><td>she work<b>s</b></td></tr>
<tr><td>Negación</td><td>I <b>don't</b> work</td><td>she <b>doesn't</b> work</td></tr>
<tr><td>Pregunta</td><td><b>Do</b> you work?</td><td><b>Does</b> she work?</td></tr></table>
<div class="warn">La -s aparece una sola vez. Si ya hay <i>does</i>, el verbo va sin ella: ❌ <s>Does he works?</s> → ✅ Does he work?</div>
<p>Cambios al escribir: go → go<b>es</b>, watch → watch<b>es</b>, study → stud<b>ies</b>, have → <b>has</b>.</p>
<div class="ex">She has breakfast at seven. <span>Desayuna a las siete.</span></div>`,
  },
  {
    id: "present-continuous", emoji: "🏃", title: "Present continuous: ahora mismo", topics: ["Present continuous"],
    summary: "Am/is/are + -ing para lo que pasa ahora o es temporal, y los verbos que no lo admiten.",
    body: `
<p><b>am / is / are + verbo-ing.</b> Para lo que ocurre <b>ahora</b> o es <b>temporal</b>.</p>
<div class="ex">I'm driving now. <span>Ahora estoy conduciendo.</span></div>
<div class="ex">I usually walk, but this week I'm taking the bus. <span>Costumbre frente a algo temporal.</span></div>
<div class="warn">No te dejes el verbo be: ❌ <s>They playing</s> → ✅ They <b>are</b> playing.</div>
<h4>Verbos que casi nunca van en -ing</h4>
<p>Los de estado: <b>know, want, need, like, love, understand, believe, belong</b>. ❌ <s>I'm knowing</s> → ✅ I know.</p>
<p>Al escribir: drive → driv<b>ing</b>, stop → sto<b>pp</b>ing, lie → l<b>y</b>ing.</p>
<div class="tip">También vale para planes ya cerrados: <i>We're meeting at eight.</i></div>`,
  },
  {
    id: "past-simple", emoji: "⏪", title: "Past simple: lo que ya terminó", topics: ["Past simple"],
    summary: "Regulares, irregulares y did para negar y preguntar.",
    body: `
<p>Para acciones <b>terminadas</b> en un momento pasado: yesterday, last week, two days ago, in 2019.</p>
<table class="lesson"><tr><th>Regulares</th><th>Irregulares frecuentes</th></tr>
<tr><td>work → work<b>ed</b><br>stop → sto<b>pped</b><br>study → stud<b>ied</b></td><td>go → went, buy → bought, see → saw, take → took, have → had, make → made, send → sent, tell → told</td></tr></table>
<h4>Negación y pregunta: did + forma base</h4>
<div class="ex">I didn't go. <span>No fui.</span></div>
<div class="ex">Did you see the match? <span>¿Viste el partido?</span></div>
<div class="warn">El pasado se marca una vez: ❌ <s>I didn't went</s> → ✅ I didn't go.</div>
<p><b>Be</b> no usa did: <i>I was, you were, were you…?, I wasn't</i>. Y nacer es <i>be born</i>: <i>I <b>was</b> born in Bilbao.</i></p>`,
  },
  {
    id: "questions", emoji: "❓", title: "Hacer preguntas", topics: ["Questions"],
    summary: "El orden de las preguntas, who como sujeto y las preguntas indirectas y educadas.",
    body: `
<p>El orden es: <b>palabra interrogativa + auxiliar + sujeto + verbo</b>.</p>
<table class="lesson"><tr><th>Pregunta</th><th>Aux.</th><th>Sujeto</th><th>Verbo</th></tr>
<tr><td>Where</td><td>do</td><td>you</td><td>live?</td></tr><tr><td>What time</td><td>does</td><td>it</td><td>start?</td></tr><tr><td>Why</td><td>didn't</td><td>you</td><td>call?</td></tr></table>
<p>Con <b>be</b> y <b>can</b> no hay do: <i>What time <b>is it</b>? <b>Can you</b> swim?</i></p>
<h4>Cuando who o what es el sujeto</h4>
<div class="ex">Who made this cake? <span>Sin did: preguntas por quien lo hizo.</span></div>
<h4>Preguntas indirectas</h4>
<p>Suenan más educadas, y detrás va el <b>orden normal</b>, sin do ni does:</p>
<div class="ex">Could you tell me where the station <b>is</b>?</div>
<div class="ex">Do you know <b>if</b> she's coming?</div>
<div class="tip"><i>What is she like?</i> pregunta cómo es; <i>How is she?</i>, qué tal está.</div>`,
  },
  {
    id: "pronouns", emoji: "👥", title: "Pronombres y posesivos", topics: ["Pronouns and possessives"],
    summary: "I, me, my, mine… y el genitivo con 's.",
    body: `
<table class="lesson"><tr><th>Sujeto</th><th>Objeto</th><th>+ nombre</th><th>Sin nombre</th></tr>
<tr><td>I</td><td>me</td><td>my</td><td>mine</td></tr><tr><td>you</td><td>you</td><td>your</td><td>yours</td></tr><tr><td>he</td><td>him</td><td>his</td><td>his</td></tr>
<tr><td>she</td><td>her</td><td>her</td><td>hers</td></tr><tr><td>it</td><td>it</td><td>its</td><td>–</td></tr><tr><td>we</td><td>us</td><td>our</td><td>ours</td></tr><tr><td>they</td><td>them</td><td>their</td><td>theirs</td></tr></table>
<div class="ex">Can you help me? This bag isn't mine, it's hers.</div>
<div class="warn"><b>Su</b> depende del dueño: de él <i>his</i>, de ella <i>her</i>, de ellos <i>their</i>.</div>
<h4>Genitivo con 's</h4>
<div class="ex">my father's car <span>El coche de mi padre. No «the car of my father».</span></div>
<p>El cuerpo y la ropa llevan posesivo: <i>She washes <b>her</b> hands.</i></p>
<p>Reflexivos: <i>He cut <b>himself</b>.</i> Singular -self, plural -selves.</p>`,
  },
  {
    id: "prepositions", emoji: "📍", title: "Preposiciones: in, on, at y compañía", topics: ["Prepositions"],
    summary: "Tiempo, lugar y las que van pegadas a un verbo o a un adjetivo.",
    body: `
<table class="lesson"><tr><th></th><th>Tiempo</th><th>Lugar</th></tr>
<tr><td><b>in</b></td><td>in July, in 2020, in the morning</td><td>in a room, in Spain</td></tr>
<tr><td><b>on</b></td><td>on Monday, on 5 May</td><td>on the table, on the wall</td></tr>
<tr><td><b>at</b></td><td>at six, at night, at the weekend</td><td>at the station, at work</td></tr></table>
<h4>Se aprenden con su pareja</h4>
<p>listen <b>to</b>, wait <b>for</b>, look <b>for</b>, depend <b>on</b>, arrive <b>at / in</b>, good <b>at</b>, interested <b>in</b>, married <b>to</b>.</p>
<div class="warn">❌ <s>depend of</s> → ✅ depend <b>on</b>. ❌ <s>married with</s> → ✅ married <b>to</b>.</div>
<div class="tip">Sin preposición: <i>go home, last week, next year, this morning.</i></div>`,
  },
  {
    id: "nouns", emoji: "🍎", title: "Plurales y nombres incontables", topics: ["Nouns and plurals"],
    summary: "Plurales irregulares, nombres sin plural y adjetivos que no cambian.",
    body: `
<p>Regla general: <b>-s</b>. Tras -s, -x, -ch, -sh: <b>-es</b> (boxes). Consonante + y: <b>-ies</b> (cities).</p>
<p>Irregulares: man → <b>men</b>, woman → <b>women</b>, child → <b>children</b>, person → <b>people</b>, foot → <b>feet</b>.</p>
<h4>Sin plural en inglés</h4>
<p><b>information, advice, furniture, luggage, news, homework</b>. Para contar: <i>a piece of advice</i>.</p>
<div class="warn">❌ <s>informations</s> → ✅ some information.</div>
<div class="warn">El adjetivo nunca lleva -s y va delante: ❌ <s>two bigs houses</s> → ✅ two big houses.</div>`,
  },
  {
    id: "participle-clauses", emoji: "✂️", title: "Participle clauses: decir lo mismo con menos", topics: ["Participle clauses"],
    summary: "Having done…, Seen from…, Not knowing…: frases de participio para textos formales.",
    body: `
<p>Sustituyen a una oración entera cuando <b>el sujeto es el mismo</b>.</p>
<table class="lesson"><tr><th>Forma</th><th>Significado</th><th>Ejemplo</th></tr>
<tr><td>-ing</td><td>a la vez, o causa</td><td><i>Not knowing what to say, he nodded.</i></td></tr>
<tr><td>participio</td><td>pasiva</td><td><i>Seen from the air, the city looks small.</i></td></tr>
<tr><td>having + participio</td><td>antes</td><td><i>Having waited for hours, they left.</i></td></tr></table>
<div class="warn">El sujeto tiene que coincidir: ❌ <s>Walking home, the rain started</s> → ✅ While I was walking home, the rain started.</div>
<p>Expresiones hechas con sujeto propio: <i>weather permitting, all things considered, that being said.</i></p>`,
  },
  {
    id: "ellipsis", emoji: "🫥", title: "Ellipsis: no repetir lo que ya se sabe", topics: ["Ellipsis and substitution"],
    summary: "So, not, one, do so, neither y nor para sonar natural.",
    body: `
<div class="ex">Will it rain? I'm afraid so. / I hope not. <span>So y not sustituyen a la frase entera.</span></div>
<div class="ex">The new model is lighter, but the old one was sturdier. <span>One evita repetir el nombre.</span></div>
<div class="ex">He told me to resign, but I've no intention of doing so. <span>Do so, más formal que do it.</span></div>
<div class="ex">She didn't apologise, nor did she explain. <span>Nor + auxiliar + sujeto.</span></div>
<div class="ex">I haven't seen it, but Ana has. <span>Basta con el auxiliar.</span></div>
<div class="warn">Con <i>think, hope, be afraid</i>: ❌ <s>I hope yes</s> → ✅ I hope so.</div>`,
  },
];
