# Créditos

## Sprites (`img/atlas.png`)

Tiles de [Dungeon Crawl Stone Soup](https://crawl.develz.org/) 0.28 (© Linley Henzell, el equipo de desarrollo y
colaboradores), basados en parte en [RLTiles](http://rltiles.sf.net), de dominio público.

Según el propio proyecto, la mayoría de sus tiles son [CC0](https://creativecommons.org/publicdomain/zero/1.0/), aunque
la situación de algunas piezas antiguas puede ser más compleja; el juego en conjunto se distribuye bajo GPL v2 o
posterior. Detalle por pieza: https://github.com/crawl/tiles. Los originales de cada sprite usado están listados en
[`tools/build_atlas.py`](tools/build_atlas.py), que solo los recorta y agrupa.

## Jefes (`img/bosses`)

Generados con IA en [PixelLab](https://www.pixellab.ai/) (modelo pixflux; las segundas formas, `_2`, y los de los mapas del mundo, con pixen) a partir de descripciones propias.

## Hoguera (`img/campfire.png`)

Generada con IA en PixelLab (modelo pixen) a partir de una descripción propia.

## Torre Infinita (`img/tower.png`)

Generada con IA en PixelLab (modelo pixen).

## Equipo (`img/atlas.png`, `img/uniques.png`)

Las piezas de jefe y parte de las de mazmorra están generadas con IA en PixelLab (originales en `tools/icons`); el resto son tiles de
Dungeon Crawl, algunos con otro color. Qué usa cada una: [`tools/item_art.py`](tools/item_art.py).

## Mapas del mundo (`img/world-vell.png`, `img/world-marches.png`, y los demás `img/world-*.png`)

Generados con IA en PixelLab (modelo pixen) a partir de descripciones propias. Parte de los caminos están pintados después con `tools/paint_roads.py`.

## Tipografía

[Jersey 15](https://github.com/scfried/soft-type-jersey), licencia SIL Open Font License 1.1 (`fonts/OFL.txt`).
