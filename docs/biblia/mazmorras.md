# Cómo se crea una mazmorra

Guía para un agente que crea una mazmorra entera, de la idea a la web. Las reglas de historia, inglés y dibujo están en las otras guías de esta carpeta; aquí va lo propio de una mazmorra.

## Encargo para copiar y pegar

Rellena lo que va entre corchetes (lo que dejes vacío lo propone el agente) y mándalo tal cual.

```text
Crea una mazmorra nueva para Dungeon of Tongues.
Tema: [p. ej. un monasterio helado en la montaña]
Se abre a nivel: [número]
Duración: [corta / media / larga]
Qué inglés entrena: [todo, o solo estos temas: …]
Algo que quiero que tenga: [puzle, trampa, personaje, o nada]

Sigue docs/biblia/mazmorras.md de principio a fin. Antes de gastar en dibujos, enséñame la propuesta corta del paso 2 y espera mi respuesta. No me desveles jefes, giros ni soluciones. No publiques sin preguntarme.
```

## Proceso

| Paso | Qué hace | Cuándo está hecho |
| --- | --- | --- |
| 1. Leer | Las guías de esta carpeta y el [registro](registro-SPOILERS.md). Mira si `main` ha cambiado desde que se escribió esta guía (`git log -- js/roam.js`). | Sabe qué nombres, enemigos y temas están cogidos. |
| 2. Proponer | Piensa tres ideas y elige la mejor. Escribe el lore del lugar y por qué está cada objeto, trampa y enemigo (ver «El lugar manda»). Enseña al dueño, sin spoilers: nombre, lugar y su historia en dos líneas, ambiente, qué alumbra, qué trampa, qué se rompe y cuánto costarán los dibujos. | El dueño dice que sí. |
| 3. Escribir | Una sola persona escribe todo: ficha, historias de los jefes, notas, puzle y personaje. | Textos en sus versiones de nivel. |
| 4. Planos | Dos plantas de exploración nuevas; antecámara y sala del jefe copiadas. | El comprobador no protesta de los planos. |
| 5. Dibujar | Primero el decorado y dos enemigos, mirados dentro del juego; luego el resto. | Todo se ve entero, del mismo estilo y del tema. |
| 6. Botín y montaje | Piezas, atlas y lista de ficheros de la web. | `node tools/check_dungeon.mjs <id>` sale en ✓. |
| 7. Jugarla | Entera, con cada jefe, en pantalla de móvil. También perder, salir a mitad y volver, fallar las palancas y pisar la trampa. | Sin errores en la consola. |
| 8. Revisión | La revisa **alguien que no la ha creado**: como jugador del nivel al que va, como editor (cosas sin sentido en ese lugar, modernas, repeticiones, contradicciones) y jugándola. Se corrige. | El revisor no se pierde en ningún sitio. |
| 9. Entregar | PR, capturas sin jefes ni soluciones y la pregunta de publicar. Se regenera el registro (`node tools/registro.mjs`). Lo que el dueño corrija se apunta en la biblia. | El dueño la tiene para probar. |

## Reglas del dueño

**El lugar manda.** Cada objeto, trampa, enemigo y jefe tiene que tener sentido en ese sitio y una razón en su historia (lore) para estar ahí. No basta con que sea bonito o que sirva al juego. Antes de dibujar, el creador escribe en pocas líneas qué es el lugar, qué pasó y quién vive en él, y junto a cada cosa que vaya a crear, por qué está allí. Si no hay un porqué, se cambia. El revisor comprueba esa lista cosa por cosa.

Las demás reglas de juego están en [Jugabilidad, «Mazmorra libre»](jugabilidad.md#mazmorra-libre) y hay que cumplirlas todas. Las que más se han fallado:

- **Todo encaja con el lugar**: luz, trampa, cortes de paso, lo que se rompe y el fondo del combate. Bajo el agua no hay antorchas, barrotes ni pinchos.
- **Pocos objetos y grandes.** Ninguno decorativo tapa ni estrecha un camino.
- **Suelo y pared se distinguen** de un vistazo.
- **Personajes y enemigos de cuerpo entero.**
- **Sin enemigos en la antecámara ni en la sala del jefe.** El jefe no aparece nada más abrir la puerta; vencido se le ve caído, y detrás hay cofre épico y salida.
- **La puerta oculta se descubre** sin pasar mucho rato buscando.
- **Todo se explica**: el jugador sabe qué buscar y por qué. Cada objeto con el que se puede actuar se reconoce como tal.

## Qué trae cada mazmorra

**Plantas.** El número es libre: el que pida la historia. Cada una es distinta de las demás en forma, decorado, puzle y peligro. El motor admite las que haga falta: las de exploración que se quieran (cuatro planos como mínimo en total), y siempre al final antecámara y jefe. En The Unblinking Deep (`gaze`) el dueño pidió cinco pisos bajando como mínimo.

**Puzles.** Las palancas son solo un ejemplo. Antes de diseñarlos, pide a un subagente puzles y mecánicas nuevas para ese lugar, parte del [catálogo](#catálogo-de-puzles-y-elementos-que-se-mueven) y no repitas lo de las mazmorras que ya hay. Se puede repetir alguno, pero no siempre los mismos. La solución sale de leer y entender un texto en inglés, y fallar nunca deja al jugador sin salida. Ejemplo: una sala de baldosas que se hunden si no se ha entendido la nota.

**Cosas que se mueven**, según el lugar: ríos de lava en un volcán, marea en una cueva marina, desprendimientos en una mina. Avisan antes, se pueden esquivar y no cierran para siempre la salida.

**Sin ventajas contra el jefe final.** Ninguna runa, objeto, puzle ni premio le quita vida ni lo debilita.

- 6 o 7 enemigos normales.
- 2 jefes (cada partida sale uno), cada uno con introducción, puerta, ataque de rabia, dos frases finales y segunda forma.
- Hoy, además, el motor pide:

- Planta 0: entrada, nota, reja, palancas en orden con su pista, cofre con la llave tras la reja, barriles o su equivalente, un prisionero o personaje que habla y puerta en el muro norte.
- Planta 1: otra nota, cofre y puerta oculta.
- Antecámara con sitio de descanso y puerta grande. Sala del jefe.
- Una trampa del suelo y un botín propio.

Ya existen en el motor, además de palancas, rejas y trampas de suelo:

- `puzzle: { type: "give" }`: estatuas o personajes a los que devolver lo que perdieron, leyendo su texto.
- `puzzle: { type: "tend" }`: regar o encender solo lo que dice una nota.
- `puzzle: { type: "pick" }`: elegir la pieza que pide un encargo.
- `puffs`: vainas que revientan a ritmo fijo.
- `gaze`: una luz que recorre la sala; junto a una estatua (`cover`) no te ve.

Un piso con `puzzle` abre su puerta `D` al resolverlo, y lleva `goals` (tres frases de meta) y `arrive` (lo que se lee al llegar). Los dibujos propios de sus piezas van en `extra` (`js/dungeon-look.js`). Cualquier otra mecánica hay que programarla, probar que se puede fallar y repetir, y enseñarla al comprobador.

## Ficheros que se tocan

`<id>` es una palabra en minúsculas (como `crypt`). La forma más segura es copiar la entrada de una mazmorra parecida y cambiarla.

| Fichero | Qué añadir |
| --- | --- |
| `js/rpg.js`, `DUNGEONS` | `name`, `level`, `power`, `length` (`short`, `medium`, `long`), `theme`, `gate`, `intro`, (`trains` y `topics` solo si se centra en unos temas), `foes` `[nombre, sprite, rasgo?]` y `bosses` |
| `js/dungeon-maps.js` | `floors` (4), `tint`, `carpet`, `emblem`, `room`, `npc` y `bosses` (la historia de cada jefe, por su sprite) |
| `js/dungeon-look.js`, `LOOKS` | textos de trampa, barril, reja y descanso, color de la luz, adorno de pared, y qué dibujos propios tiene (`light`, `trap`, `bars`, `barrel`) |
| `img/dungeon/` | los dibujos de la tabla de abajo |
| `img/bosses/` | `boss_<x>.png` y `boss_<x>_2.png`, 96×96 |
| `js/catalog.js` | `COMMON_DROPS.<id>` (mismos tipos y cantidades que las demás) y `UNIQUES.boss_<x>` (3 épicas y 2 legendarias) |
| `tools/item_art.py`, `tools/icons/` | dibujos del botín: 32×32 el común, 64×64 el de jefe |
| `tools/build_atlas.py` | sprites de enemigos o puertas que aún no estén |
| `sw.js` | los dibujos en `SHELL`, los jefes en su lista y subir el número de `CACHE` |

Cada pieza de jefe tiene un id que no se repite en todo el juego y su dibujo en `tools/icons/<id>.png`. Las comunes van por orden en `item_art.py`; las que ponen `*`, en `tools/icons/<id>_<tipo><número>.png`.

Después de tocar catálogo o sprites se rehace el atlas (hace falta Python con Pillow, y node): `python3 tools/build_atlas.py <rltiles>`. Los tiles se bajan de `http://archive.ubuntu.com/ubuntu/pool/universe/c/crawl/crawl_0.28.0.orig.tar.xz` (carpeta `source/rltiles`).

Se puede reutilizar un `theme` y una puerta que ya existan: el fondo del combate sale de `<id>-bg.png`.

## Inglés que se pregunta

Salvo que el dueño diga otra cosa, **una mazmorra pregunta de todo** (gramática, *Use of English* y vocabulario), al nivel del jugador y con sus fallos: no se le pone `topics`. La historia, las notas y los gritos del jefe tampoco dependen de un tema de gramática.

**Vocabulario nuevo**: palabras útiles para el día a día, siempre en preguntas de elegir opción. Una de cada cinco preguntas de la mazmorra es de vocabulario, y sube de nivel con el jugador. Se añaden en `js/bank-vocab.js`; una palabra que no se vaya a usar en la vida diaria no entra.

## Textos

- `intro` de cada jefe, `note` y `plaque`: tres versiones `a` (A1-B1), `b` (B2), `c` (C1-C2). `note` es una lista de líneas.
- `npc`: `name`, `talk`, `wait`, `done`, `bye`, `tell`. El personaje hace dos preguntas del banco y premia.
- Historia del jefe: `name` (en mayúsculas), `title`, `short`, `wakes`, `dead`, `exit`.
- La nota dice dónde está la llave y cómo se llega. La pista de las palancas basta para resolverlas leyendo.
- Los textos de la meta son fijos: la puerta está al norte, la reja cierra la sala `room` y la puerta oculta se marca con `emblem`.

## Planos

Cada planta es una lista de filas de texto del mismo ancho, de 21×18 como mucho.

| Letra | Qué es | Letra | Qué es |
| --- | --- | --- | --- |
| `#` | muro | `L` | palanca (en el muro) |
| `.` | suelo | `P` | piedra con la pista (en el muro) |
| `T` | antorcha o luz | `G` | reja |
| `H` | entrada | `B` | barrotes (se ve a través) |
| `D` | puerta (en el muro) | `F` | sitio de descanso |
| `X` | puerta oculta (en el muro) | `E` | salida |
| `C` | cofre | `Y` | brasero |
| `N` | nota | `r s w o` | dónde esperan los enemigos |

Además del plano, cada planta lleva:

- `name`: el rótulo que ve el jugador.
- `big`: `[tipo, x, y]`. `a` y `b` miden 1×2; `n` 2×2; `g` 2 de ancho (la puerta grande). `x, y` es la casilla de abajo a la izquierda.
- `barrels`, `remains`, `spikes`: listas de `"x,y"`. `prisoner`: una `"x,y"`.
- Planta 0: `levers` (`{"x,y": nombre}`) y `order` (los nombres en el orden bueno).
- `cave: true` para paredes de cueva y `wet: true` para charcos.

Las coordenadas empiezan en 0, `x` hacia la derecha e `y` hacia abajo. La antecámara (planta 2) y la sala del jefe (planta 3) se copian de otra mazmorra cambiando solo nombre y decorado: el juego da por hecha la posición del trono, la alfombra, la puerta grande y el cofre.

## Dibujos

Con PixelLab (`POST https://api.pixellab.ai/v2/create-image-pixen`, con `description`, `image_size` y `no_background`). No más de 3 a la vez, comprobar que ninguno sale vacío o cortado y decir lo gastado (`GET /v2/balance`).

| `<id>-…png` | Qué es | Tamaño | Sin fondo |
| --- | --- | --- | --- |
| `a`, `b` | dos objetos altos | 64×128 | sí |
| `n` | objeto ancho de la sala del jefe | 128×128 | sí |
| `g` | puerta grande | 128×128 | sí |
| `p` | prisionero o personaje | 64×64 | sí |
| `c` | antecámara con el personaje descansando | 256×256 | no |
| `bg` | fondo del combate | 224×128 | no |
| `light`, `trap`, `bars`, `barrel` | solo si no valen la antorcha, los pinchos, la reja o el barril de siempre | 64×64 | sí |

El emblema (`emblem`), el nombre de las palancas y el adorno de pared se pintan en `js/roam.js`: reutiliza los que hay (`MARKS`, `SYM`, `WALLS`) o añade el dibujo nuevo allí.

## Trampas del código

- El objeto grande `t` solo se carga en la cripta.
- La hoguera, la nota, el brasero y las burbujas de la mazmorra del mar están escritos para `deep`. Otra mazmorra sin fuego necesita tocar `restSpot`, `drawNote` y el brasero en `js/roam.js`.
- Una expedición empezada guarda sus posiciones: tras cambiar un plano, abandónala antes de probar.
- Probar en local: sustituir `js/config.js` con `page.route` y abrir el contexto con `serviceWorkers: "block"`. El elemento `#roam` ofrece `roam.step(dx,dy)`, `roam.goto(x,y)`, `roam.act()` y `roam.state()`.
- El comprobador no ve si un objeto **estrecha** un paso, si un dibujo está cortado ni si el texto se entiende. Eso se mira jugando.

## Música

Cada mazmorra tiene tres pistas, `music/<id>-1.m4a` a `-3`, y su línea en `TRACKS` (`js/music.js`); las de los jefes son comunes. Van grabadas ya bajitas (-26 LUFS). Las pistas las pone el dueño: pídeselas, y mientras tanto puede apuntar a las de otra mazmorra de ambiente parecido.

## En camino

Los monstruos van en tres tallas y andan: ver «Monstruos y tallas» en [Diseño visual](diseno-visual.md). Cada enemigo nuevo necesita su hoja en `img/monsters/`, su línea en `js/monsters.js` y entrar en `SHELL`. Sin ellas sale con el icono antiguo, quieto.

## Catálogo de puzles y elementos que se mueven

Ideas para elegir y combinar; se pueden inventar otras. Como mucho, una mecánica principal y un elemento en movimiento por planta.

| Puzle | Cómo se juega | Inglés |
| --- | --- | --- |
| Baldosas que se hunden | Una nota dice cuáles pisar; fallar te tira abajo, con escalera de vuelta | preposiciones, negaciones |
| Estatuas que giran | Una placa dice hacia dónde mira cada una | direcciones |
| El mentiroso | Varios dicen dónde está la llave y solo uno dice la verdad | modales |
| La receta | Reunir ingredientes y echarlos en orden | imperativos, cantidades |
| Campanas | Tocarlas en el orden de una historia | pasado, *before/after* |
| La balanza | Poner las ofrendas según una nota | comparativos |
| Braseros | Encender unos y no otros, según un diario | *unless*, *except* |
| La pared escondida | Unas cartas describen el punto exacto | posiciones, ordinales |
| Santo y seña | Deducirlo de lo que se oye y se lee | preguntas, cortesía |
| El disfraz | Vestirse como manda un bando | *must*, *mustn't* |
| Sepulcros | Empujarlos según los epitafios | *next to*, *between* |
| Compuertas | Cambiar el nivel del agua según las inscripciones | condicionales |
| El alma en pena | Devolverle lo que cuenta que perdió | relato en pasado |
| El ladrón | Encontrarlo por su descripción y sus huellas | oraciones de relativo |
| Puente de frases | Pisar la losa con la palabra que falta | *phrasal verbs* |
| El durmiente | Cruzar sin hacer lo que dice el aviso | prohibiciones |

| En movimiento | Dónde |
| --- | --- |
| Lenguas de lava, géiseres de vapor | volcán, forja |
| Marea, corrientes que arrastran, morenas | cuevas marinas, cisternas |
| Desprendimientos, vagonetas | minas |
| Hielo que hace resbalar | glaciares |
| Niebla venenosa | pantanos, alcantarillas |
| Raíces que cierran y abren pasos | bosques corruptos |
| Telarañas que retienen un turno | nidos |
| Péndulos y cuchillas | tumbas, fortalezas |
