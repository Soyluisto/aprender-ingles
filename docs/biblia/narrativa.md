# Narrativa

## Decidido

- **Todas las historias son medievales** (fantasía medieval), salvo que el dueño diga otra cosa. No se mezclan cosas modernas con antiguas (un sindicato en una mina medieval, por ejemplo).
- **Las cosas se explican.** Es un juego para aprender inglés: no se da nada por sabido ni se le complica al jugador. Antes de pedirle que pare una máquina, tiene que saber qué es, qué hace y por qué importa.
- **Cada misión empieza con una introducción** que sitúa sin desvelar nada.
- Que se entienda quién es quién y qué se le pide.
- Gusto por el **folclore y las leyendas urbanas** (llevadas a un mundo medieval).
- Inspirarse en otros juegos vale: **parecido, nunca idéntico**.
- **Enemigos reconocibles de un RPG**, al estilo de World of Warcraft y otros videojuegos. Variantes de color o de oficio valen (orco de sangre, orco mago). Nada de inventos raros.
- **Los pueblos humanos no son monstruos.** Sí puede haber bandidos, reinos enfrentados, renegados o caballeros que buscan duelo.
- El **gore** está permitido.
- **Variedad**: que no sean siempre las mismas historias ni los mismos enemigos.
- Conversar y regatear con personajes gusta.

## Cómo escribir (así se reescriben hoy las misiones)

- Orden de cada carta: quién la pide, qué pasa, por qué es un problema y por dónde empezar.
- Un nombre nuevo se presenta con lo que es: «Bersa Quoyle, the smith who looks after the machines».
- Lo que causa algo se dice: *because*, *so*, *as a result*. No se deja a la imaginación.
- Frases directas. El humor, si no estorba para entender. Fuera las ironías de doble vuelta.
- Las pistas de un misterio se pueden deducir leyendo, sin saber cultura externa.
- Los nombres en inglés tienen personalidad y no se repiten (ni nombre ni apellido): mirar el registro.
- En el mapa y en la pantalla no salen códigos internos de misión (M00-4 y similares).

## Palabras que delatan época moderna

Revisar a mano si aparecen: union, company, shareholder, steam, valve, dynamite, engine, engineer, inspector, telegraph, photo, camera, train, railway, electric, police, detective, insurance, factory, lawyer, newspaper, pistol, passport, robot, automaton, battery, machine, bus, taxi, phone, office, secretary, committee, manager, invoice, receipt, ticket, uniform, pencil, sandwich, coffee, sofa, umbrella, bicycle, scientist, experiment, percent, interview, appointment, department, suitcase, tie, button, sweater, pyjamas, slippers, cigar, hotel, restaurant, waiter, menu, bank, hospital, clinic, ambulance, kilo.

No todas están mal siempre (*bank* puede ser la orilla de un río); cada una se mira en su frase.

## Ejemplo

| Mal | Bien |
| --- | --- |
| «The union's engineer has a manual, or at any rate a good part of one.» | «Start with Bersa Quoyle, the smith who looks after the machines. She has a book that explains how the Thumper works, although part of it is missing.» |

## Pendiente

- El texto con el que la app pide historias nuevas a la IA dice *dark fantasy, no gore* y no dice *medieval* (`supabase/functions/game/index.ts`, `QUEST`). El de las conversaciones con personajes (`NPC`) tampoco fija la época.
- Algunos mapas tienen temas que rozan lo moderno (autómatas, por ejemplo). Ante la duda, preguntar.
