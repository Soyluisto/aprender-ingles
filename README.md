# Solo English Leveling

App web para practicar inglés (nivel B2 → C1, orientada a trabajo y fluidez).

**Web:** https://soyluisto.github.io/aprender-ingles/

## Qué incluye

- **Tarjetas propias** con mazos, edición, alta masiva (pegar desde Excel) e importar/exportar CSV.
- **Repetición espaciada**: las tarjetas que fallas vuelven antes; las que dominas, más tarde.
- **Frases con corrección IA**: en las flashcards escribes o dictas una frase con cada palabra y, al terminar, una IA (Gemini gratis, o Claude) te las corrige y explica los fallos (requiere una clave, ver SETUP.md).
- **Tutor de conversación** (🗣️ Hablar): role-plays de trabajo (entrevista, cliente, negociación, small talk…) o tema propio. Modo chat (escribes o grabas) o modo **llamada** en tiempo real con Gemini Live. Al terminar: correcciones, resumen y vocabulario que puedes guardar como tarjetas.
- **Juegos de vocabulario**: flashcards, escribir la palabra (con la frase de ejemplo con hueco), opción múltiple y parejas contra reloj.
- **Gramática** y **Use of English** por nivel (B2 intermedio / C1 difícil) y por tema: condicionales, inversión, modales, pasiva, key word transformations, word formation, open cloze, collocations, phrasal verbs, corrección de errores… Con explicación en cada respuesta y "modo difícil" (todo escribiendo).
- **Repasar fallos**: cada ejercicio que fallas queda guardado hasta que lo aciertas.
- **Leer**: artículo destacado y lo más leído hoy en Wikipedia, fuentes recomendadas (BBC Worklife, HBR, The Guardian…) y un botón para guardar palabras nuevas al vuelo.
- **Retos de escritura** diarios para llevar a clase.
- **Aventura** (⚔️): modo RPG. Toda la práctica da XP y sube de nivel a tu héroe; en las mazmorras cada combate son ejercicios de inglés, con objetos, equipo y boss final. Reglas y mazmorras en [`js/rpg.js`](js/rpg.js); gráficos en [CREDITS.md](CREDITS.md).
- **Progreso**: rango de cazador (E a S), misión diaria con recompensa, racha, % de acierto por categoría.

## Acceso y sincronización

Usa [Supabase](https://supabase.com) (gratis) para el login y para sincronizar tus datos entre dispositivos.
Solo pueden entrar las cuentas que crees tú en el panel de Supabase. Guía: [SETUP.md](SETUP.md).

Sin configurar Supabase, la app funciona en **modo local** (datos guardados solo en ese navegador).

## Añadir ejercicios

Los ejercicios están en [`js/content.js`](js/content.js). Cada uno es un objeto con categoría, nivel, tema, tipo, enunciado, respuestas aceptadas y explicación.

## Desarrollo

Es HTML + JavaScript sin dependencias ni compilación. Para probar en local:

```bash
python3 -m http.server 8000
# y abre http://localhost:8000
```
