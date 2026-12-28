---
title: 'Weight Painting'
description: 'Welcher Knochen bewegt welchen Teil der Rüstung? Stahl darf sich schließlich nicht biegen wie Leder.'
step: 4
image: '/games/blackbird/images/weightpainting/test_pose_wp_shaded.png'
---

Beim Weight Painting lege ich fest, wie stark jeder Knochen das Modell beeinflusst. Bei einer Rüstung heißt das vor allem: entscheiden, was starr bleibt.

## Starr oder beweglich

Der Helm hängt mit vollem Gewicht (1.0) am Kopf-Socket. So bleibt er fest und wabbelt nicht bei jeder Kopfbewegung. Stiefel und Handschuhe müssen an den Gelenken nachgeben, und auch Brust und Beine bekommen kleine Knautschzonen. Das muss nicht physikalisch stimmen, nur im Spiel glaubwürdig aussehen.

::bild{src="/games/blackbird/images/weightpainting/helmet_socket_weightpaint.png" alt="Helm vor dem Weight Painting"}
::

::bild{src="/games/blackbird/images/weightpainting/helmet_weightpainted.png" alt="Helm mit vollem Gewicht auf dem Kopf-Socket"}
::

## Das Schwert bleibt in Blender

In Blender animiere ich das Schwert mit, damit ich Angriffe beurteilen kann. Beim Export lasse ich es weg, denn im Spiel hängt es am Waffen-Socket. Dasselbe gilt für die übrige Ausrüstung.

Die Ausnahme sind die Handschuhe. Sie brauchen Fingerbewegungen, deshalb werden im Spiel die kompletten Hände ausgetauscht.

## Testen, korrigieren, wieder testen

Ob die Gewichte stimmen, zeigt erst eine extreme Pose. Schiebt sich dort etwas ineinander, gehe ich zurück und bessere nach.

::bild{src="/games/blackbird/images/weightpainting/test_pose_wp.png" alt="Testpose mit eingefärbten Gewichten"}
::

::bild{src="/games/blackbird/images/weightpainting/test_pose_wp_shaded.png" alt="Dieselbe Testpose mit fertigem Material"}
::
