---
title: 'Texturen und Normal Maps'
description: 'Wie 26.906 Dreiecke fast so aussehen wie 5,6 Millionen.'
step: 2
image: '/games/blackbird/images/texturing/texturing_result.png'
---

Eine Normal Map speichert, wie das Licht auf die Oberfläche des detaillierten Modells fällt. Das einfache Modell übernimmt diese Information und wirkt dadurch viel feiner, als es ist.

| Modell | Dreiecke |
| :--- | :--- |
| High-Poly | rund 5.637.000 |
| Low-Poly im Spiel | 26.906 |

::clip{src="/games/blackbird/videos/result_texturing_without_normal.mp4" caption="Ohne Normal Map wirkt die Oberfläche flach."}
::

::clip{src="/games/blackbird/videos/result_texturing_with_normal.mp4" caption="Mit Normal Map werden Kanten und Vertiefungen sichtbar."}
::

## Erst am Schwert geübt

Den Ablauf habe ich zuerst am Schwert ausprobiert. Am Anfang steht das UV-Unwrapping, also das Abwickeln der 3D-Oberfläche auf eine flache Ebene.

::bild{src="/games/blackbird/images/texturing/uv_editing.png" alt="UV-Abwicklung des Schwerts in Blender"}
::

## Der Fehler mit Shade Flat

Beim ersten Baking schienen die harten Kanten der Polygone durch die Textur. Der Grund: Das Low-Poly-Modell stand auf **Shade Flat**.

::bild{src="/games/blackbird/images/texturing/sword_normal_map.png" alt="Normal Map mit sichtbaren Polygonkanten" caption="Shade Flat: Die Kanten zeichnen sich ab."}
::

Mit **Shade Smooth** vor dem Baking wird die Oberfläche sauber.

::bild{src="/games/blackbird/images/texturing/sword_normal_map_current.png" alt="Saubere Normal Map ohne Polygonkanten" caption="Shade Smooth: Die Fläche bleibt glatt."}
::

## Farbe und Material

Danach kommen die Grundfarbe und die Maps für Metallic und Roughness. Sie steuern, wie stark eine Stelle glänzt, damit sich die Klinge vom Griff abhebt.

::bild{src="/games/blackbird/images/texturing/sword_color.png" alt="Farbtextur des Schwerts"}
::

::bild{src="/games/blackbird/images/texturing/sword_metal.png" alt="Metallic-Textur des Schwerts"}
::

::clip{src="/games/blackbird/videos/sword_normalmap_result.mp4" caption="Das fertige Schwert."}
::

## Farben erst in der Engine

Zuerst wollte ich die Farben der Rüstung fest in eine Textur schreiben. Inzwischen steuere ich sie pro Rüstungsteil über das Material in der Engine. So kann es später verschiedene Farbvarianten geben, ohne dass ich jede einzeln texturieren muss.

::clip{src="/games/blackbird/videos/material_color_update.mp4" caption="Test mit verschiedenen Farben für dieselbe Rüstung."}
::
