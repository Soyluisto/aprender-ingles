# Dungeon of Tongues

App web para practicar inglés, de A1 a C2.

**Web:** https://soyluisto.github.io/aprender-ingles/

## Qué incluye

- **Tarjetas propias** con mazos, edición, alta masiva (pegar desde Excel) e importar/exportar CSV.
- **Buscar palabras**: tocas una palabra en una historia, un combate, un ejercicio o el tutor, ves su traducción y la guardas. La traducción es de [MyMemory](https://mymemory.translated.net/doc/usagelimits.php), sin IA ni clave (5.000 caracteres al día), y solo recibe la palabra; cada una se recuerda en el dispositivo. Si no encaja, **Explain in context** pide a la IA el significado en esa frase. Si creas una tarjeta sin significado, la IA lo busca.
- **Repetición espaciada**: las tarjetas que fallas vuelven antes; las que dominas, más tarde.
- **Frases con corrección IA**: en las flashcards escribes o dictas una frase con cada palabra y, al terminar, una IA (Gemini gratis, o Claude) te las corrige y explica los fallos (requiere una clave, ver SETUP.md).
- **Tutor de conversación** (🗣️ Talk): role-plays de trabajo (entrevista, cliente, negociación, small talk…) o tema propio. Modo chat (escribes o grabas) o modo **llamada** en tiempo real con Gemini Live. Al terminar: correcciones, resumen y vocabulario que puedes guardar como tarjetas.
- **Juegos de vocabulario**: flashcards, escribir la palabra (con la frase de ejemplo con hueco), opción múltiple y parejas contra reloj.
- **Seis niveles, de A1 a C2**: un test adaptativo antes de las mazmorras fija el nivel de inglés de cada persona, que decide qué ejercicios, palabras e historias salen. El LVL del héroe va aparte y siempre empieza en 1. Reglas en [`js/levels.js`](js/levels.js).
- **Tabla de puntos débiles** de cada persona, por tema y por tipo de ejercicio (elegir, escribir, ordenar…), con las últimas 20 respuestas. Las mazmorras y los ejercicios de la IA la usan para elegir.
- **Gramática** y **Use of English** por nivel y por tema: condicionales, inversión, modales, pasiva, key word transformations, word formation, open cloze, collocations, phrasal verbs, corrección de errores… Con explicación en cada respuesta y "modo difícil" (todo escribiendo).
- **Más de una respuesta válida**: si escribes otra palabra con el mismo significado que tengas en tus tarjetas, vale. Si crees que tu respuesta también es correcta, un botón pide una segunda revisión a la IA; si la acepta, te devuelve los puntos (y el turno, en un combate) y la recuerda para no volver a preguntarla ([`js/answers.js`](js/answers.js), [`js/review.js`](js/review.js)).
- **Repasar fallos**: cada ejercicio que fallas queda guardado hasta que lo aciertas.
- **Historias** (Stories): capítulos en inglés en los que decides qué hacer y entender bien el texto da runas y objetos; misiones distintas cada vez escritas por la IA, y misiones hechas con un texto que pegues. Tocas una palabra, ves su significado y la guardas como tarjeta. Motor en [`js/story.js`](js/story.js), capítulos en [`js/stories.js`](js/stories.js).
- **Retos de escritura** diarios para llevar a clase.
- **Aventura** (⚔️): modo RPG. Toda la práctica da XP. La pestaña enseña tu personaje, tu equipo y la expedición en curso, si la hay; las mazmorras y la Arena se abren desde Vell. Seis mazmorras y una puerta roja con tus puntos débiles; salas, enemigos, presagios y boss cambian en cada expedición. Las hay cortas (5 salas), medias (7 u 8) y largas (11 o 12, con dos hogueras y mejor premio). Contra el boss, cada tres rondas escribes una frase con una de tus tarjetas y la IA decide si es crítico, golpe o fallo. Reglas y mazmorras en [`js/rpg.js`](js/rpg.js); tipos de ejercicio en [`js/quiz.js`](js/quiz.js); gráficos en [CREDITS.md](CREDITS.md).
- **Vell y las expediciones** (🏘️, dentro de Adventure): Vell es la ciudad y el centro de todo, con mercado, taberna, forja, gremio, arena y la cripta que baja a las mazmorras. Solo por su puerta se sale a otro mapa, con un sobre cerrado al día: una única misión, distinta para cada jugador, que no se conoce hasta salir. Hay tres intentos. Fuera solo curan las pociones y el botín; si caes o vuelves a mitad pierdes el intento, el progreso y los objetos ganados, y la misión empieza de nuevo. La fuerza de los enemigos va con el nivel del personaje. En las misiones convences, regateas o consuelas a un personaje escribiendo en inglés: la IA contesta, decide qué objetivos has cumplido y corrige cada frase (sin IA, hay respuestas escritas para elegir). Reglas en [`js/world.js`](js/world.js), pantallas en [`js/world-view.js`](js/world-view.js), ciudad en [`js/world-vell.js`](js/world-vell.js).
- **Caminos**: los puntos de un mapa están unidos y se avanza de uno en uno; las líneas enseñan a dónde se puede ir y ningún punto dice qué hay hasta que llegas. En los tramos intermedios pasa algo al azar (monstruo 10 %, objeto 10 %, perro 5 %, fragmentos, sucesos, decisiones o nada) y en los cruces suele haber una decisión, con un resultado distinto según lo que elijas: `ROAD`, `FORK` y `CHOICES` en [`js/world-road.js`](js/world-road.js).
- **Veintiún mapas**: The Unfinished Marches ([`js/world-data.js`](js/world-data.js), misiones M00-1 a M00-4), The Desert of Mogun Okro ([`js/world-mogun.js`](js/world-mogun.js), M01-1 a M01-4), The Fields of Tenthsheaf ([`js/world-tenth.js`](js/world-tenth.js), M02-1 a M02-4) y The Shortchange Isles ([`js/world-isles.js`](js/world-isles.js), M03-1 a M03-4), The Ailing Mangroves of Kneedeep ([`js/world-knee.js`](js/world-knee.js), M04-1 a M04-4), The Fjord of Tallowmourn ([`js/world-fjord.js`](js/world-fjord.js), M05-1 a M05-4), The Soft Hollows of Sombergill ([`js/world-gill.js`](js/world-gill.js), M06-1 a M06-4), The Long Grass of Tarn Ovoy ([`js/world-steppe.js`](js/world-steppe.js), M07-1 a M07-4), The Fair of Hollow Penny ([`js/world-fair.js`](js/world-fair.js), M08-1 a M08-4), The Nine Thousand Stairs of Omekutal ([`js/world-omek.js`](js/world-omek.js), M09-1 a M09-4), The Unpaid Depths of Skarrow ([`js/world-skar.js`](js/world-skar.js), M10-1 a M10-4), The Unlit Quays of Umberlack ([`js/world-umber.js`](js/world-umber.js), M11-1 a M11-4), The Court of Russet Courtesies ([`js/world-russet.js`](js/world-russet.js), M12-1 a M12-4), The Unmoored Isles of Harrowgale ([`js/world-harrow.js`](js/world-harrow.js), M13-1 a M13-4), The Silent Peaks of Kasumine ([`js/world-kasumine.js`](js/world-kasumine.js), M14-1 a M14-4), The Glasswild of Ommery ([`js/world-ommery.js`](js/world-ommery.js), M15-1 a M15-4), The Grudging Heights of Haldrun ([`js/world-haldrun.js`](js/world-haldrun.js), M16-1 a M16-4), The Amber Throat of Ozmerell ([`js/world-ozmerell.js`](js/world-ozmerell.js), M17-1 a M17-4), The Vacant City of Ombrel Vack ([`js/world-ombrel.js`](js/world-ombrel.js), M18-1 a M18-4), The Unfinished Country of Osmund Tarrow ([`js/world-tarrow.js`](js/world-tarrow.js), M19-1 a M19-4), The Scar of Orrowmere ([`js/world-orrow.js`](js/world-orrow.js), M20-1 a M20-4); todos menos el primero, con 10 enemigos, dos semijefes opcionales y un jefe difícil cada uno. Las preguntas salen del nivel de inglés y de los fallos de cada jugador. Cada misión empieza con una carta que cuenta quién la pide, qué se sabe y por dónde empezar (`intro`), sin adelantar nada.
- **Torre Infinita**: pisos sin fin, cada vez más difíciles, con una sola vida y récord semanal. Cada cinco pisos cambian el ambiente, los enemigos y los temas, y un guardián cierra el paso; al vencerlo se descansa o se elige una runa. No usa la IA. Reglas y dificultad en [`js/tower.js`](js/tower.js).
- **Arena** (1 contra 1): combates automáticos, sin preguntas, que deciden tus stats, tu equipo y algo de suerte. De momento hay diez rivales del juego, de menos a más. Motor y rivales en [`js/arena.js`](js/arena.js); pantalla en [`js/arena-view.js`](js/arena-view.js).
- **Ejercicios nuevos a medida**: cada día la IA escribe ejercicios sobre tus temas flojos, otra petición los resuelve a ciegas y solo pasan los que coinciden ([`js/fresh.js`](js/fresh.js), función `exercises`).
- **Stats y equipo**: vida, fuerza, inteligencia, agilidad, defensa, concentración y suerte; 12 huecos; cinco estilos según el arma y un hechizo que se carga con los aciertos. 308 piezas: cada mazmorra tiene las suyas y las épicas y legendarias solo las suelta su jefe. Piezas en [`js/catalog.js`](js/catalog.js), reglas en [`js/items.js`](js/items.js), pantalla en [`js/gearview.js`](js/gearview.js).
- **Progresión larga**: niveles sin tope cada vez más caros, exámenes de rango (E a SSS), profundidades sin límite en cada mazmorra, forja con fragmentos ([`js/rpg.js`](js/rpg.js)); tres misiones al día, reto semanal y estrellas por tema ([`js/quests.js`](js/quests.js)).
- **Progreso**: racha, % de acierto por categoría y maestría por tema.

## Acceso y sincronización

Usa [Supabase](https://supabase.com) (gratis) para el login y para sincronizar tus datos entre dispositivos.
Solo pueden entrar las cuentas que crees tú en el panel de Supabase. Guía: [SETUP.md](SETUP.md).

Sin configurar Supabase, la app funciona en **modo local** (datos guardados solo en ese navegador).

## Añadir ejercicios

Los ejercicios están en [`js/content.js`](js/content.js). Cada uno es un objeto con categoría, nivel, tema, tipo, enunciado, respuestas aceptadas y explicación.

Los de A1, A2, B1 y C2 están en `js/bank-a1.js`, `bank-a2.js`, `bank-b1.js` y `bank-c2.js`; los de B2 y C1 más nuevos, en [`js/grammar-c1.js`](js/grammar-c1.js), una fila por ejercicio, con explicación en inglés y en español. La interfaz está en inglés; el español queda como ayuda desplegable y en las lecciones.

- **Otra mazmorra:** una entrada más en `DUNGEONS` (`js/rpg.js`), con su `length`: `short`, `medium` o `long`.
- **Otro capítulo:** un objeto más en `CHAPTERS` (`js/stories.js`).
- **Otra misión o suceso del mundo:** una entrada en `QUESTS` (y su id en `quests` de la zona) o en `EVENTS` (`js/world-data.js`).
- **Otra zona del mundo:** un fichero como `js/world-mogun.js` (con `roads`, los caminos entre puntos), su línea en `ZONES` y `eventsOf` (`js/world-data.js`), el mapa de 384x512 en `img/` (si le faltan caminos, `tools/paint_roads.py`), los enemigos en `tools/build_atlas.py`, los semijefes y el jefe en `img/bosses` (96x96) y los premios en `QUEST_GEAR` y `UNIQUES` (`js/catalog.js`). Añade los ficheros a `sw.js`.
- **Otra pieza de equipo:** al final de su lista en `js/catalog.js` y su dibujo en `tools/item_art.py` (o un PNG en `tools/icons`).
- **Otro sprite:** una línea en `TILES` (`tools/build_atlas.py`).

## Desarrollo

Es HTML + JavaScript sin dependencias ni compilación. Para probar en local:

```bash
python3 -m http.server 8000
# y abre http://localhost:8000
```
