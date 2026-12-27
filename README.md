# Solo English Leveling

App web para practicar inglés (nivel B2 → C1, orientada a trabajo y fluidez).

**Web:** https://soyluisto.github.io/aprender-ingles/

## Qué incluye

- **Tarjetas propias** con mazos, edición, alta masiva (pegar desde Excel) e importar/exportar CSV.
- **Buscar palabras**: tocas una palabra en una historia, un combate, un ejercicio o el tutor, ves su significado y la guardas. Si creas una tarjeta sin significado, la IA lo busca.
- **Repetición espaciada**: las tarjetas que fallas vuelven antes; las que dominas, más tarde.
- **Frases con corrección IA**: en las flashcards escribes o dictas una frase con cada palabra y, al terminar, una IA (Gemini gratis, o Claude) te las corrige y explica los fallos (requiere una clave, ver SETUP.md).
- **Tutor de conversación** (🗣️ Talk): role-plays de trabajo (entrevista, cliente, negociación, small talk…) o tema propio. Modo chat (escribes o grabas) o modo **llamada** en tiempo real con Gemini Live. Al terminar: correcciones, resumen y vocabulario que puedes guardar como tarjetas.
- **Juegos de vocabulario**: flashcards, escribir la palabra (con la frase de ejemplo con hueco), opción múltiple y parejas contra reloj.
- **Gramática** y **Use of English** por nivel (B2 intermedio / C1 difícil) y por tema: condicionales, inversión, modales, pasiva, key word transformations, word formation, open cloze, collocations, phrasal verbs, corrección de errores… Con explicación en cada respuesta y "modo difícil" (todo escribiendo).
- **Más de una respuesta válida**: si escribes otra palabra con el mismo significado que tengas en tus tarjetas, vale. Si crees que tu respuesta también es correcta, un botón pide una segunda revisión a la IA; si la acepta, te devuelve los puntos (y el turno, en un combate) y la recuerda para no volver a preguntarla ([`js/answers.js`](js/answers.js), [`js/review.js`](js/review.js)).
- **Repasar fallos**: cada ejercicio que fallas queda guardado hasta que lo aciertas.
- **Historias** (Stories): capítulos en inglés en los que decides qué hacer y entender bien el texto da runas y objetos; misiones distintas cada vez escritas por la IA, y misiones hechas con un texto que pegues. Tocas una palabra, ves su significado y la guardas como tarjeta. Motor en [`js/story.js`](js/story.js), capítulos en [`js/stories.js`](js/stories.js).
- **Retos de escritura** diarios para llevar a clase.
- **Aventura** (⚔️): modo RPG. Toda la práctica da XP. Seis mazmorras y una puerta roja con tus puntos débiles; salas, enemigos, presagios y boss cambian en cada expedición. Contra el boss, cada tres rondas escribes una frase con una de tus tarjetas y la IA decide si es crítico, golpe o fallo. Reglas y mazmorras en [`js/rpg.js`](js/rpg.js); tipos de ejercicio en [`js/quiz.js`](js/quiz.js); gráficos en [CREDITS.md](CREDITS.md).
- **Ejercicios nuevos a medida**: cada día la IA escribe ejercicios sobre tus temas flojos, otra petición los resuelve a ciegas y solo pasan los que coinciden ([`js/fresh.js`](js/fresh.js), función `exercises`).
- **Progresión larga**: niveles sin tope cada vez más caros, exámenes de rango (E a SSS), profundidades sin límite en cada mazmorra, forja con fragmentos y sala de trofeos ([`js/rpg.js`](js/rpg.js)); tres misiones al día, reto semanal y estrellas por tema ([`js/quests.js`](js/quests.js)).
- **Progreso**: racha, % de acierto por categoría y maestría por tema.

## Acceso y sincronización

Usa [Supabase](https://supabase.com) (gratis) para el login y para sincronizar tus datos entre dispositivos.
Solo pueden entrar las cuentas que crees tú en el panel de Supabase. Guía: [SETUP.md](SETUP.md).

Sin configurar Supabase, la app funciona en **modo local** (datos guardados solo en ese navegador).

## Añadir ejercicios

Los ejercicios están en [`js/content.js`](js/content.js). Cada uno es un objeto con categoría, nivel, tema, tipo, enunciado, respuestas aceptadas y explicación.

Los más nuevos están en [`js/grammar-c1.js`](js/grammar-c1.js), una fila por ejercicio, con explicación en inglés y en español. La interfaz está en inglés; el español queda como ayuda desplegable y en las lecciones.

- **Otra mazmorra:** una entrada más en `DUNGEONS` (`js/rpg.js`).
- **Otro capítulo:** un objeto más en `CHAPTERS` (`js/stories.js`).
- **Otro sprite:** una línea en `TILES` (`tools/build_atlas.py`).

## Desarrollo

Es HTML + JavaScript sin dependencias ni compilación. Para probar en local:

```bash
python3 -m http.server 8000
# y abre http://localhost:8000
```
