// Lecciones de gramática para leer, explicadas en español. Las de A1-A2 y C2 están en lessons-basic.js.
// Cada lección tiene:
//   id, title, emoji, summary (una frase), topics (temas de ejercicios de content.js /
//   grammar-b2.js que cubre: sirve para recomendarla según los fallos y para el botón
//   "Practicar este tema") y body (HTML estático).
// Bloques de estilo disponibles en body: <div class="ex">ejemplo</div>, <div class="tip">truco</div>,
// <div class="warn">error típico</div>, tablas normales.

import { BASIC_LESSONS } from "./lessons-basic.js";

export const LESSONS = [
  ...BASIC_LESSONS,
  // ------------------------------------------------------------------ CONDICIONALES
  {
    id: "conditionals", emoji: "🔀", title: "Condicionales: zero, first, second y third",
    summary: "Qué tiempo va en cada parte del if y qué diferencia hay entre real, improbable e imposible.",
    topics: ["Conditionals"],
    body: `
<p>Un condicional tiene dos partes: la <b>condición</b> (<i>if</i> + …) y el <b>resultado</b>. Lo que cambia entre tipos es <b>lo real o probable</b> que es la situación y <b>a qué tiempo</b> se refiere.</p>
<table class="lesson">
<tr><th>Tipo</th><th>If…</th><th>Resultado</th><th>Para qué</th></tr>
<tr><td><b>Zero</b></td><td>present simple</td><td>present simple</td><td>Verdades generales, cosas que siempre pasan.</td></tr>
<tr><td><b>First</b></td><td>present simple</td><td>will / can / may + verbo</td><td>Futuro <b>real y probable</b>.</td></tr>
<tr><td><b>Second</b></td><td>past simple</td><td>would / could / might + verbo</td><td>Presente o futuro <b>imaginario o poco probable</b>.</td></tr>
<tr><td><b>Third</b></td><td>past perfect (had + participio)</td><td>would / could / might <b>have</b> + participio</td><td><b>Pasado imposible</b>: imaginar algo que ya no se puede cambiar.</td></tr>
</table>

<h4>Zero conditional</h4>
<div class="ex">If you heat ice, it melts. <span>Si calientas hielo, se derrite (siempre).</span></div>
<div class="ex">If I drink coffee after 6, I can't sleep.</div>

<h4>First conditional</h4>
<div class="ex">If it rains tomorrow, we'll cancel the trip.</div>
<div class="ex">If you send me the file today, I can review it tonight.</div>
<div class="warn">Nunca <i>will</i> después de <i>if</i> (ni de <i>when, as soon as, unless, before, until</i>): ❌ <s>If it will rain</s> → ✅ If it rains. ❌ <s>When I will arrive</s> → ✅ When I arrive.</div>

<h4>Second conditional</h4>
<p>El pasado aquí <b>no habla del pasado</b>: marca "distancia de la realidad".</p>
<div class="ex">If I had more time, I would learn Japanese. <span>No tengo tiempo: es imaginario.</span></div>
<div class="ex">If I were you, I'd accept the offer. <span>Consejo típico. Con <i>were</i> para todas las personas (en registro formal).</span></div>
<div class="tip">First vs second: depende de cómo lo veas tú. <i>If I get the job, I'll move to London</i> (creo que es posible). <i>If I got the job, I'd move to London</i> (lo veo difícil).</div>

<h4>Third conditional</h4>
<p>Imaginas un pasado distinto. Suele expresar <b>arrepentimiento, reproche o alivio</b>.</p>
<div class="ex">If I had left earlier, I wouldn't have missed the train. <span>Pero salí tarde y lo perdí.</span></div>
<div class="ex">If she hadn't helped me, I would never have finished on time.</div>
<div class="ex">We could have won if we'd played better.</div>
<div class="warn">❌ <s>If I would have known</s> → ✅ If I <b>had</b> known. El <i>would</i> nunca va en la parte del <i>if</i>.</div>
<div class="tip">Ojo con <b>'d</b>: en la parte del if es <i>had</i> (If I'd known…), en el resultado es <i>would</i> (…I'd have called you).</div>

<h4>Otras palabras en lugar de if</h4>
<ul>
<li><b>unless</b> = if not: <i>I won't go unless you come with me.</i></li>
<li><b>as long as / provided (that) / providing</b> = siempre que: <i>You can borrow it as long as you return it.</i></li>
<li><b>in case</b> = por si: <i>Take an umbrella in case it rains.</i> (no es lo mismo que <i>if</i>)</li>
<li><b>otherwise</b> = si no: <i>Hurry up, otherwise we'll be late.</i></li>
</ul>`,
  },
  {
    id: "mixed-conditionals", emoji: "🔁", title: "Condicionales mixtos",
    summary: "Mezclar un pasado imaginario con un presente imaginario (y al revés).",
    topics: ["Mixed conditionals"],
    body: `
<p>A veces la condición y el resultado no están en el mismo tiempo. Entonces se mezcla un tercer y un segundo condicional.</p>
<h4>1. Pasado → consecuencia en el presente</h4>
<p><b>If + past perfect, would + verbo</b></p>
<div class="ex">If I had studied medicine, I would be a doctor now. <span>No estudié medicina (pasado) → no soy médico (ahora).</span></div>
<div class="ex">If we hadn't missed the flight, we would be in Rome right now.</div>
<h4>2. Situación permanente → consecuencia en el pasado</h4>
<p><b>If + past simple, would have + participio</b></p>
<div class="ex">If I weren't so shy, I would have spoken to her at the party. <span>Soy tímido (siempre) → no le hablé (ayer).</span></div>
<div class="ex">If he spoke English, they would have hired him.</div>
<div class="tip">Busca las pistas de tiempo: <i>now, today, still</i> → resultado con <i>would + verbo</i>. <i>yesterday, last year</i> → resultado con <i>would have</i>.</div>`,
  },
  {
    id: "would", emoji: "🤔", title: "Would: para qué sirve (todos sus usos)",
    summary: "Would no es solo 'condicional': también es pasado de will, hábito, petición educada y deseo.",
    topics: ["Used to / would", "Conditionals", "Wishes", "Reported speech"],
    body: `
<p><i>Would</i> es el pasado de <i>will</i>, y casi todos sus usos salen de ahí: habla de algo <b>alejado de la realidad, del momento presente o de la franqueza directa</b>. Va siempre con el verbo en infinitivo sin <i>to</i> y se contrae como <b>'d</b>.</p>

<h4>1. Situaciones imaginarias (condicional)</h4>
<div class="ex">I would travel more if I had the money. <span>Viajaría…</span></div>
<div class="ex">It would have been easier to take a taxi. <span>Habría sido… (pasado imaginario: would have + participio)</span></div>

<h4>2. Peticiones y ofertas educadas</h4>
<p>Más suave que <i>will/can</i>. Muy útil en el trabajo.</p>
<div class="ex">Would you send me the report by Friday?</div>
<div class="ex">Would you mind closing the door? <span>Después de <i>mind</i>, verbo en -ing.</span></div>
<div class="ex">Would you like some coffee? / I'd like a table for two.</div>

<h4>3. Preferencias: would rather / would prefer</h4>
<div class="ex">I'd rather work from home. <span>Prefiero… (sin to)</span></div>
<div class="ex">I'd prefer to work from home.<span>Con to.</span></div>
<div class="ex">I'd rather you didn't tell anyone. <span>Si es otra persona: would rather + sujeto + pasado.</span></div>

<h4>4. Hábitos del pasado</h4>
<p>Como <i>used to</i>, pero <b>solo con acciones repetidas</b>, no con estados.</p>
<div class="ex">When I was a kid, my grandfather would tell us stories every Sunday. <span>Solía contarnos…</span></div>
<div class="warn">❌ <s>I would have long hair</s> (estado) → ✅ I used to have long hair.</div>

<h4>5. Futuro visto desde el pasado (estilo indirecto)</h4>
<div class="ex">"I'll call you." → She said she would call me.</div>
<div class="ex">I knew it would be a difficult year. <span>Sabía que sería…</span></div>

<h4>6. Quejas con wish</h4>
<div class="ex">I wish you would stop interrupting me. <span>Ojalá dejaras de… (te molesta y quieres que cambie)</span></div>

<h4>7. Negativa a hacer algo en el pasado</h4>
<div class="ex">The car wouldn't start. / He wouldn't listen to me. <span>No había manera de que arrancara / no quería escucharme.</span></div>

<h4>8. Suavizar opiniones</h4>
<div class="ex">I would say it's the best option. / I'd imagine they're busy. <span>Yo diría que…</span></div>

<div class="tip">Cuando veas <i>would</i>, pregúntate: ¿es imaginario, educado, un hábito pasado o un "will" contado desde el pasado? Casi siempre es uno de esos cuatro.</div>`,
  },
  {
    id: "wishes", emoji: "🌠", title: "Wish, if only, I'd rather, it's time",
    summary: "Cómo expresar deseos y arrepentimientos: un tiempo 'hacia atrás'.",
    topics: ["Wishes"],
    body: `
<p>Después de <i>wish</i> e <i>if only</i> el verbo va <b>un tiempo hacia atrás</b>, igual que en los condicionales.</p>
<table class="lesson">
<tr><th>Quieres cambiar…</th><th>Estructura</th><th>Ejemplo</th></tr>
<tr><td>el presente</td><td>wish + past simple</td><td>I wish I <b>had</b> more free time. <span class="muted">(no lo tengo)</span></td></tr>
<tr><td>el pasado (arrepentimiento)</td><td>wish + past perfect</td><td>I wish I <b>hadn't said</b> that. <span class="muted">(lo dije)</span></td></tr>
<tr><td>una capacidad</td><td>wish + could</td><td>I wish I <b>could</b> speak Chinese.</td></tr>
<tr><td>el comportamiento de otro (queja)</td><td>wish + would</td><td>I wish he <b>would</b> stop smoking.</td></tr>
</table>
<div class="warn">❌ <s>I wish I can</s> → ✅ I wish I could. ❌ <s>I wish I would have…</s> → ✅ I wish I had…</div>
<div class="warn">No uses <i>wish + would</i> contigo mismo: ❌ <s>I wish I would be taller</s> → ✅ I wish I were taller.</div>
<h4>If only</h4>
<p>Igual que <i>wish</i>, pero más intenso: <i>If only I had listened to you!</i></p>
<h4>I'd rather + sujeto + pasado</h4>
<div class="ex">I'd rather you came tomorrow. <span>Preferiría que vinieras…</span></div>
<h4>It's (high) time + sujeto + pasado</h4>
<div class="ex">It's time we left. / It's high time you got a job. <span>Ya va siendo hora de que…</span></div>
<div class="tip">Para desear algo que sí es posible en el futuro no se usa <i>wish</i>, se usa <i>hope</i>: <i>I hope you get the job.</i></div>`,
  },
  {
    id: "used-to", emoji: "⏪", title: "Used to, would, be used to, get used to",
    summary: "Hábitos del pasado frente a estar o acostumbrarse a algo.",
    topics: ["Used to / would"],
    body: `
<table class="lesson">
<tr><th>Forma</th><th>Significado</th><th>Ejemplo</th></tr>
<tr><td><b>used to + verbo</b></td><td>Solía (ya no)</td><td>I used to live in Madrid.</td></tr>
<tr><td><b>would + verbo</b></td><td>Solía (solo acciones repetidas)</td><td>Every summer we would go camping.</td></tr>
<tr><td><b>be used to + -ing / nombre</b></td><td>Estar acostumbrado</td><td>I'm used to working late.</td></tr>
<tr><td><b>get used to + -ing / nombre</b></td><td>Acostumbrarse (proceso)</td><td>I'm getting used to driving on the left.</td></tr>
</table>
<div class="warn">En preguntas y negativas desaparece la <i>d</i>: ✅ Did you <b>use</b> to…? / I didn't <b>use</b> to… ❌ <s>Did you used to</s>.</div>
<div class="warn">Después de <i>be/get used to</i> va <b>-ing</b>, porque <i>to</i> es preposición: ❌ <s>I'm used to work</s> → ✅ I'm used to working.</div>
<div class="tip">Para el presente no existe <i>use to</i>: usa <i>usually</i>. ❌ <s>I use to go to the gym</s> → ✅ I usually go to the gym.</div>`,
  },

  // ------------------------------------------------------------------ TIEMPOS VERBALES
  {
    id: "narrative-tenses", emoji: "📖", title: "Tiempos narrativos: contar historias en pasado",
    summary: "Past simple, past continuous, past perfect y past perfect continuous juntos.",
    topics: ["Narrative tenses", "Past perfect"],
    body: `
<table class="lesson">
<tr><th>Tiempo</th><th>Uso en una historia</th></tr>
<tr><td><b>Past simple</b> (worked)</td><td>Los hechos principales, en orden.</td></tr>
<tr><td><b>Past continuous</b> (was working)</td><td>El fondo: algo en curso cuando pasó otra cosa.</td></tr>
<tr><td><b>Past perfect</b> (had worked)</td><td>Algo que pasó <b>antes</b> de otro momento del pasado.</td></tr>
<tr><td><b>Past perfect continuous</b> (had been working)</td><td>Una actividad larga hasta ese momento del pasado (y que explica algo).</td></tr>
</table>
<div class="ex">I <b>was walking</b> home when it <b>started</b> to rain. I <b>had left</b> my umbrella at the office, so I <b>got</b> soaked. I was tired because I <b>had been working</b> since 7.</div>
<h4>Past simple vs past perfect</h4>
<div class="ex">When I arrived, the film started. <span>Llegué y entonces empezó.</span></div>
<div class="ex">When I arrived, the film had started. <span>Ya había empezado antes de llegar.</span></div>
<div class="tip">Si el orden ya está claro (con <i>after, before</i>), el past perfect es opcional: <i>After he (had) finished, he left.</i></div>
<div class="warn">Verbos de estado (<i>know, believe, own, want</i>) no van en continuo: ❌ <s>I was knowing</s> → ✅ I knew.</div>
<h4>It was the first time…</h4>
<div class="ex">It was the first time I had flown alone. <span>(en presente: It's the first time I've flown…)</span></div>`,
  },
  {
    id: "present-perfect", emoji: "⏳", title: "Present perfect vs past simple",
    summary: "Cuándo usar have done, cuándo did, y qué aporta el continuo (have been doing).",
    topics: ["Present perfect"],
    body: `
<p>El <b>present perfect</b> (have + participio) une el pasado con el presente. El <b>past simple</b> habla de un momento pasado terminado.</p>
<h4>Usa present perfect…</h4>
<ul>
<li>Experiencias sin fecha: <i>I've been to Japan twice.</i></li>
<li>Periodo que sigue abierto: <i>I've had three meetings today / this week.</i></li>
<li>Resultado presente: <i>I've lost my keys</i> (y no puedo entrar).</li>
<li>Con <b>for / since</b> para algo que sigue: <i>I've worked here for five years / since 2021.</i></li>
<li>Con <b>just, already, yet, ever, never</b>.</li>
</ul>
<h4>Usa past simple…</h4>
<ul><li>Con un momento terminado: <i>yesterday, last week, in 2019, ago, when I was young</i>.</li></ul>
<div class="warn">❌ <s>I have seen him yesterday</s> → ✅ I saw him yesterday. (Diferencia con el español de España, donde "lo he visto hoy/ayer" se mezcla).</div>
<div class="warn">❌ <s>I work here since 2020</s> → ✅ I've worked / I've been working here since 2020.</div>
<h4>Simple vs continuous</h4>
<div class="ex">I've written three emails. <span>Resultado, cantidad.</span></div>
<div class="ex">I've been writing emails all morning. <span>Duración, actividad (quizá no terminada).</span></div>
<div class="tip">Preguntas de duración: <i>How long have you been learning English?</i> Si el verbo es de estado (know, have, be), simple: <i>How long have you known her?</i></div>`,
  },
  {
    id: "future-forms", emoji: "🔮", title: "Formas de futuro",
    summary: "will, going to, presente continuo, present simple, future continuous y future perfect.",
    topics: ["Future forms"],
    body: `
<table class="lesson">
<tr><th>Forma</th><th>Uso</th><th>Ejemplo</th></tr>
<tr><td><b>will</b></td><td>Decisión en el momento, predicción opinada, promesas, ofertas.</td><td>I'll help you. / I think it'll rain.</td></tr>
<tr><td><b>going to</b></td><td>Planes ya decididos; predicción con evidencia.</td><td>I'm going to change jobs. / Look at those clouds, it's going to rain.</td></tr>
<tr><td><b>present continuous</b></td><td>Planes concretos acordados (hora, lugar).</td><td>I'm meeting the client at 10.</td></tr>
<tr><td><b>present simple</b></td><td>Horarios fijos.</td><td>The train leaves at 8:15.</td></tr>
<tr><td><b>will be + -ing</b></td><td>En curso en un momento futuro.</td><td>This time tomorrow I'll be flying to NY.</td></tr>
<tr><td><b>will have + participio</b></td><td>Terminado antes de un momento futuro.</td><td>By Friday I'll have finished the report.</td></tr>
</table>
<div class="tip"><i>By</i> + momento casi siempre pide future perfect: <i>By the end of the year, we'll have hired ten people.</i></div>
<div class="warn">Decisión espontánea: ❌ <s>The phone is ringing. I'm going to answer it</s> → ✅ I'll answer it.</div>
<h4>Otras expresiones</h4>
<ul><li><b>be about to</b> = estar a punto de: <i>The meeting is about to start.</i></li>
<li><b>be due to</b> = estar previsto: <i>The new version is due to launch in May.</i></li>
<li><b>be likely to</b> = ser probable: <i>Prices are likely to rise.</i></li></ul>`,
  },

  // ------------------------------------------------------------------ MODALES
  {
    id: "modals", emoji: "🧭", title: "Modales: obligación, consejo, permiso y capacidad",
    summary: "must vs have to, mustn't vs don't have to, should, could, be able to, needn't…",
    topics: ["Modals"],
    body: `
<h4>Obligación</h4>
<ul><li><b>must</b>: obligación que siente quien habla. <i>I must call my mum.</i></li>
<li><b>have to</b>: obligación externa (normas). <i>We have to wear a badge at work.</i></li></ul>
<div class="warn"><b>mustn't</b> = está prohibido. <b>don't have to / needn't</b> = no es necesario. <i>You mustn't smoke here</i> vs <i>You don't have to come if you're busy.</i></div>
<p>En pasado <i>must</i> no existe para obligación: <i>had to</i>. <i>I had to work late yesterday.</i></p>
<h4>Consejo y crítica</h4>
<ul><li><b>should / ought to</b>: <i>You should talk to HR.</i></li>
<li><b>should have + participio</b> = deberías haber (crítica o arrepentimiento): <i>You should have told me earlier.</i></li>
<li><b>had better</b> = más vale que (advertencia): <i>You'd better leave now or you'll miss the bus.</i></li></ul>
<h4>Capacidad</h4>
<ul><li><b>can / could</b>: <i>I could swim when I was five</i> (capacidad general en el pasado).</li>
<li><b>was able to / managed to</b>: lo conseguiste en una ocasión concreta. <i>The exam was hard but I was able to finish it.</i></li>
<li>En otros tiempos, <b>be able to</b>: <i>I'll be able to come. / I've never been able to…</i></li></ul>
<h4>Permiso</h4>
<p><i>Can I…? / Could I…? / May I…?</i> (de menos a más formal).</p>
<h4>Necesidad en el pasado</h4>
<div class="ex">I didn't need to buy food. <span>No era necesario (y no lo compré, o da igual).</span></div>
<div class="ex">I needn't have bought food. <span>Lo compré, pero no hacía falta.</span></div>`,
  },
  {
    id: "modals-deduction", emoji: "🕵️", title: "Modales de deducción (must, might, can't)",
    summary: "Cómo decir lo seguro o probable que es algo, en presente y en pasado.",
    topics: ["Modals of deduction"],
    body: `
<table class="lesson">
<tr><th>Seguridad</th><th>Presente</th><th>Pasado</th></tr>
<tr><td>Casi seguro que sí</td><td><b>must</b> be</td><td><b>must have</b> been</td></tr>
<tr><td>Posible</td><td><b>might / may / could</b> be</td><td><b>might / may / could have</b> been</td></tr>
<tr><td>Casi seguro que no</td><td><b>can't / couldn't</b> be</td><td><b>can't / couldn't have</b> been</td></tr>
</table>
<div class="ex">He's not answering. He must be in a meeting.</div>
<div class="ex">She can't be 40, she looks much younger.</div>
<div class="ex">The road is wet. It must have rained last night.</div>
<div class="ex">They might have missed the train. <span>Quizá perdieron el tren.</span></div>
<div class="warn">Lo contrario de <i>must</i> en deducción es <b>can't</b>, no <i>mustn't</i>: ❌ <s>He mustn't be at home</s> → ✅ He can't be at home.</div>
<div class="tip"><i>could have</i> también puede significar "podría haber (pero no lo hice)": <i>I could have called you, but I forgot.</i> El contexto lo aclara.</div>`,
  },

  // ------------------------------------------------------------------ ESTRUCTURAS
  {
    id: "passive", emoji: "🔄", title: "La voz pasiva",
    summary: "be + participio en todos los tiempos, y las pasivas impersonales (it is said that…).",
    topics: ["Passive"],
    body: `
<p>Se usa cuando importa más la acción o el objeto que quién la hace. Estructura: <b>be (en el tiempo que toque) + participio</b>.</p>
<table class="lesson">
<tr><th>Tiempo</th><th>Ejemplo</th></tr>
<tr><td>Present simple</td><td>Emails <b>are sent</b> every day.</td></tr>
<tr><td>Present continuous</td><td>The office <b>is being painted</b>.</td></tr>
<tr><td>Past simple</td><td>The contract <b>was signed</b> yesterday.</td></tr>
<tr><td>Present perfect</td><td>The meeting <b>has been cancelled</b>.</td></tr>
<tr><td>Future / modal</td><td>It <b>will be finished</b> soon. / It <b>must be done</b> today.</td></tr>
<tr><td>Modal pasado</td><td>It <b>should have been sent</b> earlier.</td></tr>
</table>
<p>Para decir quién lo hace: <b>by</b>. <i>The app was designed by a small team.</i></p>
<h4>Pasivas impersonales (muy típicas en B2)</h4>
<div class="ex">People say that he is rich. → <b>It is said that</b> he is rich. → He <b>is said to be</b> rich.</div>
<div class="ex">They believe the thief escaped. → The thief <b>is believed to have escaped</b>. <span>Acción anterior: to have + participio.</span></div>
<div class="warn">Los verbos con dos objetos suelen empezar por la persona: ✅ I was given a promotion (más natural que <i>A promotion was given to me</i>).</div>
<div class="tip">En español usamos mucho "se": <i>Se habla inglés</i> → <i>English is spoken.</i></div>`,
  },
  {
    id: "causative", emoji: "💇", title: "Causativa: have / get something done",
    summary: "Cuando otra persona hace algo por ti (me corté el pelo = me lo cortaron).",
    topics: ["Causative"],
    body: `
<p><b>have / get + objeto + participio</b>: alguien hace el trabajo por ti.</p>
<div class="ex">I had my hair cut yesterday. <span>Me corté el pelo (en la peluquería).</span></div>
<div class="ex">We're getting the kitchen renovated.</div>
<div class="ex">You should have your car checked before the trip.</div>
<div class="tip">También para cosas malas que te pasan: <i>I had my phone stolen.</i> (Me robaron el móvil.)</div>
<div class="warn">❌ <s>I cut my hair</s> (si fuiste a la peluquería significa que te lo cortaste tú) → ✅ I had my hair cut.</div>
<h4>Con la persona que lo hace</h4>
<ul><li><b>have someone do</b>: <i>I'll have my assistant send you the details.</i></li>
<li><b>get someone to do</b> (convencer): <i>I got my brother to help me move.</i></li></ul>`,
  },
  {
    id: "reported-speech", emoji: "💬", title: "Estilo indirecto (reported speech)",
    summary: "Cómo contar lo que dijo otro: cambio de tiempos, preguntas y verbos como suggest.",
    topics: ["Reported speech"],
    body: `
<p>Si el verbo introductorio está en pasado (<i>said, told</i>), los tiempos suelen ir <b>un paso atrás</b>:</p>
<table class="lesson">
<tr><th>Lo que dijo</th><th>Lo que cuentas</th></tr>
<tr><td>"I <b>am</b> tired."</td><td>She said she <b>was</b> tired.</td></tr>
<tr><td>"I <b>have finished</b>."</td><td>He said he <b>had finished</b>.</td></tr>
<tr><td>"I <b>saw</b> it."</td><td>She said she <b>had seen</b> it.</td></tr>
<tr><td>"I <b>will</b> call."</td><td>He said he <b>would</b> call.</td></tr>
<tr><td>"I <b>can</b> help."</td><td>She said she <b>could</b> help.</td></tr>
</table>
<p>También cambian: <i>today → that day, tomorrow → the next day, here → there, ago → before</i>.</p>
<div class="tip">Si sigue siendo verdad, no hace falta cambiar: <i>He said he works in Madrid</i> (todavía trabaja allí).</div>
<h4>say vs tell</h4>
<div class="warn"><i>tell</i> necesita persona: ✅ He told <b>me</b> that… / ✅ He said that… ❌ <s>He said me</s>.</div>
<h4>Preguntas</h4>
<p>Orden de frase afirmativa, sin <i>do/did</i> y sin interrogación.</p>
<div class="ex">"Where do you live?" → She asked me where I lived. <span>❌ where did I live</span></div>
<div class="ex">"Are you coming?" → He asked if / whether I was coming.</div>
<h4>Verbos que resumen</h4>
<ul><li><b>suggest + -ing</b> o <b>suggest that + sujeto + verbo</b>: <i>She suggested going out / that we (should) go out.</i> ❌ <s>suggested me to go</s></li>
<li><b>advise / warn / ask / tell + persona + to</b>: <i>He advised me to wait.</i></li>
<li><b>offer / promise / refuse / agree + to</b>: <i>She offered to help.</i></li>
<li><b>apologise for / admit / deny + -ing</b>: <i>He denied taking the money.</i></li></ul>`,
  },
  {
    id: "relative-clauses", emoji: "🔗", title: "Oraciones de relativo (who, which, that, whose…)",
    summary: "Defining vs non-defining, cuándo quitar el pronombre y cuándo usar comas.",
    topics: ["Relative clauses"],
    body: `
<table class="lesson">
<tr><th>Pronombre</th><th>Para</th></tr>
<tr><td>who</td><td>personas</td></tr>
<tr><td>which</td><td>cosas</td></tr>
<tr><td>that</td><td>personas o cosas (solo sin comas)</td></tr>
<tr><td>whose</td><td>posesión (cuyo)</td></tr>
<tr><td>where / when</td><td>lugar / tiempo</td></tr>
<tr><td>whom</td><td>persona como objeto (formal, tras preposición)</td></tr>
</table>
<h4>Defining (sin comas)</h4>
<p>Información necesaria para saber de quién hablas.</p>
<div class="ex">The colleague who/that helped me is leaving.</div>
<h4>Non-defining (con comas)</h4>
<p>Información extra. <b>Nunca con that</b> y nunca se puede omitir el pronombre.</p>
<div class="ex">My boss, who is from Ireland, speaks very fast.</div>
<div class="ex">He missed the deadline, which annoyed everyone. <span>which = "lo cual"</span></div>
<div class="warn">❌ <s>My car, that is red, …</s> → ✅ My car, which is red, …</div>
<div class="warn">"Lo que" al principio no es <i>which</i>, es <b>what</b>: ✅ What I need is a holiday. ❌ <s>The thing what…</s></div>
<h4>Omitir el pronombre</h4>
<p>Solo en defining y cuando es <b>objeto</b>: <i>The book (that) I'm reading is great.</i> No si es sujeto: ❌ <s>The man lives next door is…</s></p>
<h4>Preposiciones</h4>
<div class="ex">The person I spoke to… (informal) = The person to whom I spoke… (formal)</div>`,
  },
  {
    id: "gerund-infinitive", emoji: "🔤", title: "Gerundio o infinitivo (-ing / to)",
    summary: "Qué verbos van con -ing, cuáles con to, y los que cambian de significado.",
    topics: ["Gerund vs infinitive"],
    body: `
<h4>Con -ing</h4>
<p><i>enjoy, avoid, mind, finish, consider, suggest, deny, admit, risk, keep, miss, can't stand, look forward to, be used to</i>, y <b>después de cualquier preposición</b>.</p>
<div class="ex">I avoid driving in the city. / I'm interested in learning more. / I look forward to hearing from you.</div>
<h4>Con to</h4>
<p><i>want, decide, hope, plan, agree, refuse, manage, afford, offer, promise, seem, tend, would like</i>.</p>
<div class="ex">We decided to postpone the launch. / I can't afford to buy a car.</div>
<h4>Verbo + persona + to</h4>
<p><i>ask, tell, want, allow, advise, encourage, expect, remind</i>: <i>She wants me to call her.</i> ❌ <s>She wants that I call</s>.</p>
<h4>Cambian de significado</h4>
<table class="lesson">
<tr><th>Verbo</th><th>+ to</th><th>+ -ing</th></tr>
<tr><td>remember / forget</td><td>acordarse de hacer algo (antes de hacerlo): <i>Remember to lock the door.</i></td><td>recordar algo hecho: <i>I remember locking it.</i></td></tr>
<tr><td>stop</td><td>parar para hacer otra cosa: <i>We stopped to have lunch.</i></td><td>dejar de: <i>I stopped smoking.</i></td></tr>
<tr><td>try</td><td>intentar (esfuerzo): <i>I tried to open it.</i></td><td>probar (experimento): <i>Try restarting it.</i></td></tr>
<tr><td>regret</td><td>lamentar comunicar: <i>We regret to inform you…</i></td><td>arrepentirse: <i>I regret quitting.</i></td></tr>
<tr><td>mean</td><td>tener intención: <i>I didn't mean to hurt you.</i></td><td>implicar: <i>It means working weekends.</i></td></tr>
<tr><td>go on</td><td>pasar a otra cosa: <i>He went on to become CEO.</i></td><td>seguir: <i>She went on talking.</i></td></tr>
</table>
<div class="warn">Truco con <b>to</b> preposición: si puedes poner un nombre detrás, va -ing. <i>I'm looking forward to the trip → to seeing you.</i> Igual con <i>object to, be committed to, when it comes to</i>.</div>`,
  },
  {
    id: "inversion", emoji: "🙃", title: "Inversión para dar énfasis",
    summary: "Never have I…, Not only…, Hardly… when, Had I known…",
    topics: ["Inversion"],
    body: `
<p>Con ciertas expresiones negativas o restrictivas al principio de la frase, se invierte sujeto y auxiliar <b>como en una pregunta</b>. Suena formal y enfático.</p>
<div class="ex"><b>Never have I seen</b> such a mess. <span>(= I have never seen…)</span></div>
<div class="ex"><b>Not only did she finish</b> the project, but she also trained the team.</div>
<div class="ex"><b>Hardly had I arrived when</b> the phone rang. / <b>No sooner had</b> I arrived <b>than</b>… <span>Nada más llegar…</span></div>
<div class="ex"><b>Rarely / Seldom do we</b> get complaints.</div>
<div class="ex"><b>Under no circumstances should you</b> share your password.</div>
<div class="ex"><b>Only when</b> I read the contract <b>did I realise</b>… <span>(se invierte la segunda parte)</span></div>
<div class="ex"><b>Little did they know</b> that… <span>Poco sabían que…</span></div>
<h4>Condicionales sin if</h4>
<div class="ex">Had I known = If I had known. / Should you need help = If you need help. / Were I you = If I were you.</div>
<div class="warn">Si no hay auxiliar, añade <i>do/does/did</i>: ❌ <s>Not only she finished</s> → ✅ Not only did she finish.</div>`,
  },
  {
    id: "cleft", emoji: "🎯", title: "Cleft sentences (What I need is…, It was… that)",
    summary: "Partir la frase en dos para destacar una parte.",
    topics: ["Cleft sentences"],
    body: `
<h4>What… is/was</h4>
<div class="ex">I need a break. → <b>What I need is</b> a break.</div>
<div class="ex"><b>What surprised me was</b> how cheap it was.</div>
<div class="ex"><b>What happened was (that)</b> the server crashed.</div>
<h4>It is/was… that/who</h4>
<div class="ex">Tom broke the printer. → <b>It was Tom who</b> broke the printer (no yo).</div>
<div class="ex"><b>It wasn't until</b> I moved to London <b>that</b> I really learned English. <span>No fue hasta que…</span></div>
<h4>All / The thing / The reason</h4>
<div class="ex"><b>All I want is</b> some peace. / <b>The reason why</b> I called <b>is that</b>…</div>`,
  },
  {
    id: "subjunctive", emoji: "🎩", title: "Subjuntivo en inglés (I suggest he be…)",
    summary: "Formas formales tras suggest, insist, recommend, it's essential that…",
    topics: ["Subjunctive"],
    body: `
<p>Es raro, pero aparece en inglés formal y en exámenes. Después de <i>suggest, recommend, insist, demand, propose, it's essential/vital/important that</i>, el verbo va en <b>forma base</b> para todas las personas (sin -s, sin pasado).</p>
<div class="ex">The doctor recommended that he <b>take</b> a week off. <span>no "takes"</span></div>
<div class="ex">It's essential that every employee <b>be</b> informed.</div>
<div class="ex">They insisted that she <b>not leave</b> early.</div>
<div class="tip">En inglés británico es igual de correcto con <b>should</b>: <i>They recommended that he should take a week off.</i></div>
<p>Otros restos del subjuntivo: <i>If I were you</i>, <i>I wish it were…</i>, <i>as it were</i>, <i>God save the King</i>.</p>`,
  },
  {
    id: "linking-words", emoji: "🧷", title: "Conectores (although, despite, however…)",
    summary: "Cómo se construye cada conector de contraste, causa y finalidad.",
    topics: ["Linking words"],
    body: `
<h4>Contraste: la estructura cambia según el conector</h4>
<table class="lesson">
<tr><th>Conector</th><th>Va seguido de</th><th>Ejemplo</th></tr>
<tr><td>although / even though / though</td><td>frase (sujeto + verbo)</td><td>Although it was late, we kept working.</td></tr>
<tr><td>despite / in spite of</td><td>nombre o -ing</td><td>Despite the rain / Despite being tired, …</td></tr>
<tr><td>despite the fact that</td><td>frase</td><td>Despite the fact that it rained, …</td></tr>
<tr><td>however / nevertheless</td><td>nueva frase, con coma</td><td>It was expensive. However, it was worth it.</td></tr>
<tr><td>whereas / while</td><td>frase (comparar dos cosas)</td><td>I love coffee, whereas my wife prefers tea.</td></tr>
</table>
<div class="warn">❌ <s>Despite of</s> → ✅ despite / in spite of. ❌ <s>Despite it was late</s> → ✅ Although it was late.</div>
<h4>Causa</h4>
<p><i>because / as / since</i> + frase; <i>because of / due to / owing to</i> + nombre.</p>
<div class="ex">The flight was delayed due to the fog.</div>
<h4>Finalidad</h4>
<p><i>to / in order to / so as to</i> + verbo; <i>so that</i> + frase (a menudo con can/could).</p>
<div class="ex">I left early so that I could avoid the traffic. / …in order not to be late.</div>
<div class="warn">❌ <s>for to buy</s> → ✅ to buy. "Para + verbo" es <i>to</i>.</div>
<h4>Añadir y resultado</h4>
<p><i>moreover, furthermore, in addition, besides</i> · <i>therefore, as a result, consequently, so</i>.</p>`,
  },

  // ------------------------------------------------------------------ OTROS
  {
    id: "articles", emoji: "📰", title: "Artículos: a, an, the o nada",
    summary: "Donde más fallamos los hispanohablantes: generalizar sin artículo.",
    topics: ["Articles"],
    body: `
<h4>Sin artículo (ø) para hablar en general</h4>
<div class="ex">ø Life is short. / I love ø music. / ø People are worried about ø inflation.</div>
<div class="warn">En español decimos "<b>la</b> vida", "<b>la</b> gente": en inglés va sin <i>the</i> si es general. ❌ <s>The life is hard</s>.</div>
<h4>The</h4>
<ul><li>Algo concreto o ya mencionado: <i>The meeting we had yesterday…</i></li>
<li>Algo único: <i>the sun, the internet, the government</i>.</li>
<li>Superlativos y ordinales: <i>the best, the first</i>.</li>
<li>Ríos, mares, cordilleras y países en plural o con "Republic/Kingdom": <i>the Thames, the Alps, the USA, the UK</i>.</li></ul>
<h4>A / an</h4>
<ul><li>Uno cualquiera, primera mención: <i>I saw a great film.</i></li>
<li>Profesiones: <i>She's an engineer.</i> ❌ <s>She's engineer</s></li>
<li>a/an depende del sonido: <i>an hour, a university, an MBA</i>.</li></ul>
<h4>Sin artículo también</h4>
<p><i>go to work / bed / school / hospital</i> (por su función), <i>at home</i>, comidas (<i>have lunch</i>), idiomas, deportes, la mayoría de países y ciudades.</p>`,
  },
  {
    id: "quantifiers", emoji: "🔢", title: "Cuantificadores (much, many, few, little…)",
    summary: "Contables e incontables, few vs a few, each vs every, none of…",
    topics: ["Quantifiers"],
    body: `
<table class="lesson">
<tr><th>Contables (plural)</th><th>Incontables</th></tr>
<tr><td>many, (a) few, fewer, a number of</td><td>much, (a) little, less, an amount of</td></tr>
</table>
<p>Para ambos: <i>a lot of, lots of, plenty of, some, any, no, enough, most</i>.</p>
<h4>few vs a few</h4>
<div class="ex">I have a few friends here. <span>Algunos (positivo).</span></div>
<div class="ex">I have few friends here. <span>Pocos (negativo, casi ninguno).</span></div>
<p>Igual con <i>little / a little</i> para incontables.</p>
<div class="warn">Incontables en inglés que en español sí se cuentan: <i>advice, information, news, furniture, equipment, research, feedback</i>. ❌ <s>an advice, informations</s> → ✅ a piece of advice, some information.</div>
<h4>Otros</h4>
<ul><li><b>each / every</b> + singular: <i>Every employee has a laptop.</i></li>
<li><b>both / either / neither</b> para dos; <i>neither of</i> + verbo en singular (formal).</li>
<li><b>none of</b> + plural: <i>None of my colleagues speak/speaks Spanish.</i></li></ul>`,
  },
  {
    id: "comparatives", emoji: "⚖️", title: "Comparativos y superlativos",
    summary: "Formas, intensificadores (much, far, a bit) y estructuras como the more… the more.",
    topics: ["Comparatives"],
    body: `
<ul><li>Una sílaba: <i>cheap → cheaper → the cheapest</i>.</li>
<li>Dos o más: <i>expensive → more expensive → the most expensive</i>.</li>
<li>Acabados en -y: <i>easy → easier</i>. Irregulares: <i>good/better/best, bad/worse/worst, far/further</i>.</li></ul>
<h4>Matizar la diferencia</h4>
<div class="ex">much / far / a lot + comparativo: <i>This option is <b>far</b> cheaper.</i></div>
<div class="ex">slightly / a bit / a little: <i>It's <b>slightly</b> more expensive.</i></div>
<div class="warn">❌ <s>very cheaper</s> → ✅ much cheaper.</div>
<h4>Estructuras útiles</h4>
<div class="ex"><b>The more</b> you practise, <b>the easier</b> it gets.</div>
<div class="ex">It's getting <b>harder and harder</b>. <span>cada vez más</span></div>
<div class="ex">It's not <b>as</b> expensive <b>as</b> I thought. / It's <b>twice as</b> big.</div>
<div class="warn">❌ <s>more better</s>, <s>more easy</s>. Y "que" es <b>than</b>, no <i>that</i>.</div>`,
  },
  {
    id: "question-tags", emoji: "❓", title: "Question tags (…, isn't it?)",
    summary: "Las coletillas de confirmación y sus casos raros.",
    topics: ["Question tags"],
    body: `
<p>Frase afirmativa → tag negativo; frase negativa → tag afirmativo. Se repite el <b>auxiliar</b>.</p>
<div class="ex">You work here, <b>don't you</b>? / She hasn't called, <b>has she</b>? / They'll come, <b>won't they</b>?</div>
<h4>Casos especiales</h4>
<ul><li>I'm right, <b>aren't I</b>?</li>
<li>Let's go, <b>shall we</b>?</li>
<li>Imperativo: Close the door, <b>will you</b>?</li>
<li>Palabras negativas (never, nobody, hardly): tag afirmativo. <i>He never calls, <b>does he</b>?</i></li>
<li>Nobody / everybody → <i>they</i>: <i>Nobody came, <b>did they</b>?</i></li>
<li>There is… → <i>isn't there?</i></li></ul>`,
  },
  {
    id: "word-order", emoji: "🧱", title: "Orden de las palabras",
    summary: "Adverbios, preguntas indirectas y el orden de los adjetivos.",
    topics: ["Word order"],
    body: `
<h4>Adverbios de frecuencia</h4>
<p>Antes del verbo principal, pero <b>después de be</b> y del primer auxiliar.</p>
<div class="ex">I <b>always</b> check my email. / She is <b>never</b> late. / I have <b>never</b> been there.</div>
<h4>Nada entre el verbo y su objeto</h4>
<div class="warn">❌ <s>I like very much football</s> → ✅ I like football very much. ❌ <s>She speaks very well English</s> → ✅ She speaks English very well.</div>
<h4>Preguntas indirectas</h4>
<p>Tras <i>Can you tell me…, Do you know…, I wonder…</i> el orden es de frase afirmativa.</p>
<div class="ex">Do you know where the station <b>is</b>? <span>❌ where is the station</span></div>
<div class="ex">Could you tell me what time it <b>starts</b>? <span>❌ what time does it start</span></div>
<h4>Orden de adjetivos</h4>
<p>Opinión → tamaño → edad → forma → color → origen → material → propósito: <i>a lovely small old Italian wooden table</i>.</p>
<h4>Phrasal verbs</h4>
<p>Con pronombre, en medio: <i>Turn it off</i> ❌ <s>Turn off it</s>.</p>`,
  },
];

export const lessonById = (id) => LESSONS.find((l) => l.id === id);

// Puntúa cada lección según los fallos del usuario.
//  - pending: ejercicios fallados que aún no ha acertado (stats.mistakes)
//  - topicStats: { [topic]: { ok, total } } histórico por tema
// Devuelve [{ lesson, pending, wrong, total, score }] ordenado de más a menos urgente
// (solo lecciones con algún fallo).
export function recommendLessons(exercises, mistakes = [], topicStats = {}) {
  const pendingByTopic = {};
  const byId = new Map(exercises.map((e) => [e.id, e]));
  for (const id of mistakes) {
    const e = byId.get(id);
    if (e) pendingByTopic[e.topic] = (pendingByTopic[e.topic] || 0) + 1;
  }
  return LESSONS.map((lesson) => {
    // La primera es el tema principal; las demás cuentan la mitad.
    let pending = 0, wrong = 0, total = 0, score = 0;
    lesson.topics.forEach((t, i) => {
      const w = i === 0 ? 1 : 0.5;
      const p = pendingByTopic[t] || 0;
      const s = topicStats[t] || { ok: 0, total: 0 };
      pending += p; wrong += s.total - s.ok; total += s.total;
      score += w * (p * 2 + (s.total - s.ok));
    });
    return { lesson, pending, wrong, total, score };
  }).filter((r) => r.score > 0).sort((a, b) => b.score - a.score);
}
