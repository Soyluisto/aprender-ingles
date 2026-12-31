# Jugabilidad

Los números de «Así está hoy» viven en el código; si no coinciden, manda el código y se corrige esta guía.

## Decidido

**Idea general**
- RPG que dé ganas de volver: subir de nivel cuesta, escala y no se llega pronto al 20.
- Contenido ampliable y variado.

**La ciudad y la misión del día**
- **Vell** (ciudad medieval con taberna, forja, mercado...) es el centro. A los mapas solo se sale por su puerta.
- **Una misión al día**, de un solo mapa, distinta para cada jugador. No se sabe qué misiones hay en ningún mapa.
- Los **puntos están conectados**: no se salta por donde no se ha pasado. Nunca dos puntos casi en el mismo sitio.
- No se sabe qué hay en un punto hasta llegar; si hay un enemigo, se pelea.
- En los tramos pasan cosas: monstruo (10 %), poción u objeto (10 %), un perro (5 %) o cualquier tontería ajena a la misión.
- Hay decisiones con consecuencias.
- En la misión solo curan las pociones y el botín. No hay hogueras.
- **Morir o volver a Vell** a mitad: se pierde el progreso y lo encontrado, y se empieza de nuevo. **3 intentos** al día; si se pierde, al día siguiente toca otra.
- Los enemigos pegan según el nivel del personaje.
- Los **semijefes y el boss pueden no salir en una misión**. Vencer al boss final es difícil.

**Personaje y equipo**
- Stats: vida, fuerza (ataque), inteligencia (magia), agilidad (esquivar), defensa; se pueden añadir más.
- Huecos: cabeza, hombreras, pechera, brazalete, cinturón, pantalones, botas, abalorio, anillos y armas (varios tipos, o escudo más arma).
- Estilo libre: no hay clases fijas.
- El equipo puesto **se ve en el personaje** en los combates y en la pantalla de equipo.
- Andando por la mazmorra, el personaje es un dibujo con sus cuatro vistas (frente, espalda y lados). Su raza, sexo y oficio (guerrero, mago o asesino) los elige el jugador; el oficio solo cambia el aspecto, no depende del arma.
- Las mazmorras preguntan **todo tipo de inglés**, salvo que se diga otra cosa. El vocabulario nuevo es útil para el día a día, sube de nivel con el jugador y se pregunta eligiendo opción.
- **Nada debilita al jefe final**: ni runas, ni objetos, ni premios que le quiten vida.
- Las mazmorras tienen las plantas que pida su historia, todas distintas entre sí, con puzles variados (no siempre palancas) y cosas que se mueven según el lugar.
- Cada mazmorra suelta solo sus objetos; las **épicas y legendarias**, solo jefes concretos con su misma temática.
- Al menos **300 objetos**.
- Máximo **4 pociones, 5 pistas y 2 escudos**.

**Modos**
- Mazmorras de distintas longitudes.
- **Torre Infinita**: cada piso más difícil, una vida, récord semanal.
- **Arena**: 1 contra 1 automático, sin inglés, estilo *El Bruto*, en su pestaña. Pensada para enfrentar a jugadores; de momento hay 10 rivales del juego.

**Pantallas**
- Sin tienda suelta ni apartado de trofeos; las mazmorras y la Arena se abren desde Vell. En Adventure solo lo que está en curso.

**Metas de contenido**
- 100 enemigos normales, 24 jefes y 20 mazmorras. Por mapa nuevo: 10 enemigos, 2 semijefes y 1 boss.

## Mazmorra libre

Pedido por el dueño del juego. Las seis mazmorras se juegan así; la puerta roja, el examen, la torre y las misiones del mapa van como antes. El código está en `js/roam.js` (plano), `js/dungeon-maps.js` (plantas y textos) y `js/dungeon-look.js` (aspecto de cada una).

- El personaje se mueve libre por la mazmorra; el combate sigue siendo como el de hoy.
- Sin opción de huir. Pocos enemigos por piso; si te ven, te persiguen mientras te tengan a la vista.
- Con todos muertos, aparece uno nuevo a los 10 pasos, en un punto que no se vea.
- Las mazmorras tienen pisos hacia abajo o hacia arriba. La puerta va en una pared y ambientada; puede pedir llave, o estar oculta tras un secreto.
- El personaje mira hacia donde camina; en combate, hacia la derecha.
- Va por turnos: mueve el jugador y luego el enemigo. El enemigo ataca solo en su turno y desde una casilla colindante; si acaba de acercarse, espera. Si el jugador se queda quieto, pierde el turno. Al atacar, un efecto llamativo.
- En la mazmorra, la acción (hablar, romper) es un enlace dentro del pergamino del mensaje, sin botones grandes y llamativos.
- Decorado con pocos objetos y grandes, y cadenas en las paredes; nada recargado.
- Un objeto con el que no se puede interactuar nunca tapa ni estrecha un camino (salvo algo como lava): siempre se puede rodear.
- En la antecámara del jefe no salen monstruos.
- El jefe final tiene su propia sala épica y no aparece nada más abrir la puerta. Al vencerle se le ve caído (algo de gore), se sigue avanzando hasta un cofre épico y hay una puerta para salir de la mazmorra.
- Las mazmorras pueden tener algún puzle o trampa.
- La niebla sigue la vista del jugador por ángulos, no por casillas.
- Todo objeto, trampa y monstruo concuerda con el lugar y tiene una razón en su historia (lore) para estar ahí.
- Cada mazmorra se ambienta según lo que es (un sótano: barrotes, celdas y decorado). Luces, trampas, obstáculos y lo que se rompe tienen que encajar: en una de agua no hay antorchas, barrotes ni pinchos, sino cristales, coral y morenas.
- El fondo del combate es el de la mazmorra en la que se está.
- Los personajes se dibujan de cuerpo entero.
- Suelo y pared se tienen que distinguir de un vistazo. Hay mapa de lo explorado.

## Así está hoy

- 21 mapas, unas 100 misiones, 6 mazmorras más la puerta roja (puntos débiles) y el examen de rango.
- Enemigos de mapa nuevos: 10 por mapa. Semijefes siempre evitables.
- Cada mapa nuevo: 4 misiones (dos de su temática, una de intriga y una contra el boss) y una cacería del boss si quedó pendiente.
- Conversaciones: 6 mensajes como mucho; bastan 2 objetivos cumplidos. Sin IA hay respuestas escritas.
- Mazmorras cortas (5 salas), medias (7 u 8) y largas (11 o 12, con dos hogueras). Cada 3 rondas contra el boss se escribe una frase propia.
- Botín: enemigo normal 15 %, enemigo con rasgo 25 %, cofre y boss siempre. Épica segura cada 8 jefes sin verla; legendaria, cada 30.
- Rarezas: común, poco común, rara, épica y legendaria (de 1 a 5 stats).
- XP para subir del nivel N: `10 × N^1,7`, redondeado, por 10. Rangos E a SSS con examen.
- Stats extra: concentración (críticos) y suerte (mejor botín).

## Al diseñar una misión nueva

- Se puede entender qué hacer sin haber jugado otra.
- Todo lugar que se nombra existe como punto y se llega por caminos.
- Se prueba el camino bueno, el malo, morir y volver a Vell.
- Nada exige una IA disponible para terminar.
- En los mapas, una decisión no puede llamarse igual que un campo del motor (`note`, `seed`, `side`, `flags`...): se pisa sin dar error.
