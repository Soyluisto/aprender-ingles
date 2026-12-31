# Diseño visual

## Decidido

- Aspecto de **RPG en pixel art**.
- **Mapas despejados**: pocos lugares y separados. Sobran los árboles y tiendas de relleno.
- **Épicas y legendarias: dibujo único y muy detallado.** De rara hacia abajo, más sencillo (botas y cinturones comunes, lo más simple).
- El equipo se ve sobre el personaje.
- Para los jefes gustan los dos estilos probados, el oscuro y elegante sobre todo.
- La antecámara del boss tiene al personaje en una hoguera.

## Así está hoy

| Pieza | Tamaño | Con qué se hace |
| --- | --- | --- |
| Enemigos y sprites | 32×32 | tiles de Dungeon Crawl, a veces con otro tono (`tools/build_atlas.py`) |
| Objetos de mazmorra | 32×32 | tiles o PixelLab (`tools/icons`, `tools/item_art.py`) |
| Objetos de jefe | 64×64 | PixelLab |
| Jefes y semijefes | 96×96 | PixelLab, en `img/bosses` (segunda forma: `_2`) |
| Mapas | 384×512 | PixelLab, modelo pixen, vista *high top-down* |
| Escenas (hoguera, torre) | hasta 256×256 | PixelLab pixen |

- Tipografía: Jersey 15. Créditos y licencias en [`CREDITS.md`](../../CREDITS.md).

## Consejos que han funcionado

- Mapa: enumerar los lugares en la descripción y pedir *few places far apart, wide open ground*. Si faltan caminos, `tools/paint_roads.py`.
- pixen da más detalle pero a veces corta la figura; pixflux saca cuerpos enteros pero oscuros.
- No lanzar más de 3 imágenes a la vez, y comprobar que ninguna sale vacía.

## Monstruos y tallas

Aprobado el 2026-12-31. Una casilla mide 32.

| Talla | Alto | Lienzo en PixelLab |
| --- | --- | --- |
| Pequeño | 1 casilla | 32×32 |
| Mediano (como el personaje) | 1 casilla y media | 48×48 |
| Grande | 2 casillas, empieza en sitios anchos | 64×64 |

- En cada piso, sobre todo pequeños y medianos, y como mucho un grande.
- Jefes y semijefes: el tamaño que diga Luis, con mejor dibujo y, para el combate, volumen y sombras.
- Todos andan (`/characters/animations`, plantilla `walking-4-frames`, cuatro vistas). Los que flotan (fantasmas, libros) no tienen cuadros: se mecen.
- Personajes: `/create-character-v3` a 64×64, dibujados a tres cuartos para que midan como un mediano.

## Jefes de mazmorra

- Cada jefe tiene una tira de 7 cuadros de 192×192 en `img/bosses/hd/` (respira en la sala y en el combate) y su talla en `js/bosses.js`: de 120 a 144 en la sala, y la segunda forma 8 más.
- Cómo se hacen: el PNG de 96×96 ampliado a 192, redibujado con `/edit-images-v2` (volumen, luz principal y de borde, texturas, mismo diseño) y animado con `/animate-with-text-v3`, 6 cuadros. Unas 16 generaciones por dibujo.
- No enseñar a Luis los dibujos de jefes que no haya visto.
