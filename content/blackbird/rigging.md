---
title: 'Rigging mit Rigify'
description: 'Ein Skelett für die Figur, mit Ankerpunkten für austauschbare Rüstung. Und zwei Fehlermeldungen, die Zeit gekostet haben.'
step: 3
image: '/games/blackbird/images/rigging/char_rig.png'
---

Für das Skelett nutze ich Rigify, das in Blender als Add-on dabei ist. Es erzeugt aus einem einfachen Meta-Rig ein komplettes Steuerungs-Rig.

## Das Gesicht kann weg

Unter dem Helm braucht die Figur keine Mimik. Alle Gesichtsknochen habe ich deshalb gelöscht.

::bild{src="/games/blackbird/images/rigging/rigify_rig_delete_face.png" alt="Gesichtsknochen im Rigify-Rig ausgewählt"}
::

::bild{src="/games/blackbird/images/rigging/rig_face_del.png" alt="Rig ohne Gesichtsknochen"}
::

## Fehler 1: der versteckte Knochen

Im Kopf sitzt ein winziger Gesichtsknochen, den man leicht übersieht. Bleibt er stehen, bricht Rigify mit einer Fehlermeldung ab.

::bild{src="/games/blackbird/images/rigging/error_when_not_upgrade_face.png" alt="Fehlermeldung von Rigify wegen eines übrigen Gesichtsknochens"}
::

::bild{src="/games/blackbird/images/rigging/hidden_face_bone.png" alt="Der versteckte Gesichtsknochen im Kopf"}
::

## Fehler 2: Knochen, die sich nicht berühren

Manche Knochen müssen genau aneinander anschließen, zum Beispiel in der Wirbelsäule. Verschiebt man einen davon aus Versehen, lässt sich das Rig nicht mehr erzeugen.

::bild{src="/games/blackbird/images/rigging/spine_not_overlapped.png" alt="Wirbelsäule mit einer Lücke zwischen zwei Knochen" caption="Falsch: Zwischen den Knochen ist eine Lücke."}
::

::bild{src="/games/blackbird/images/rigging/spine_overlapped.png" alt="Wirbelsäule mit sauber verbundenen Knochen" caption="Richtig: Die Enden liegen genau aufeinander."}
::

::bild{src="/games/blackbird/images/rigging/disjoint_error_message.png" alt="Fehlermeldung von Rigify zu nicht verbundenen Knochen"}
::

## Sockets für die Ausrüstung

Rüstung und Waffen sollen im Spiel austauschbar sein. Dafür hat das Rig zusätzliche Knochen als Ankerpunkte bekommen: für Helm, Schultern, Brust, Hände, Beine, Schuhe und Waffe.

::bild{src="/games/blackbird/images/rigging/char_meta_rig.png" alt="Meta-Rig mit farbig markierten Sockets"}
::

## Das fertige Rig

::bild{src="/games/blackbird/images/rigging/char_rig.png" alt="Fertiges Steuerungs-Rig der Figur"}
::
