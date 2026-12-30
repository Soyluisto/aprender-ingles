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
