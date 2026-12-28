---
title: 'Snake Classic'
description: 'Die Schlange bewegt sich im Raster und wächst mit jedem Bissen. Nach einem Crash geht es sofort von vorn los.'
image: '/games/snake-classic/images/snake-classic.png'
video: '/games/snake-classic/videos/snake-classic.mp4'
framework: 'SFML'
language: 'C++'
devtime: 'ca. 1 Monat'
githubLink: 'https://github.com/jjmercado/Snake_classic'
buildsystem: 'CMake'
downloads:
    windows: '/downloads/SnakeApp.zip'
    linux: '/downloads/SnakeApp.tar.gz'
tags:
    - C++
    - SFML
---

## Das Spielprinzip

Der Spieler steuert eine Schlange durch ein zweidimensionales Spielfeld. Mit jedem aufgenommenen Item wächst die Schlange, was die Navigation zunehmend erschwert. Die Kernmechaniken umfassen:

- Grid-Movement: Die Schlange bewegt sich in festen Schritten auf einem Gitter, wobei die Richtung nur um 90 Grad geändert werden kann.

- Wachstums-Logik: Jedes Mal, wenn der Kopf der Schlange mit einem Futter-Objekt kollidiert, wird ein neues Segment am Ende angehängt.

- Neustart: Das Spiel endet nicht es startet immer wieder neu, sobald der Kopf die Spielfeldbegrenzung berührt oder mit dem eigenen Körper kollidiert (Self-Collision).

## Steuerung

- Schlange: Taste <kbd>W</kbd> (hoch), <kbd>S</kbd> (runter), <kbd>A</kbd> (links) und <kbd>D</kbd> (rechts)

## Technische Highlights & Features

- Datenstrukturen: Effiziente Verwaltung der Schlangensegmente, um das Nachrücken der Glieder performant zu berechnen.

- Grid-basierte Kollisionserkennung: Prüfung der Positionen auf dem Koordinatensystem zur Erkennung von Treffern (Kopf vs. Futter oder Kopf vs. Körper).

- Randomized Spawning: Algorithmus zur Platzierung von Futter auf freien Feldern, die nicht vom Körper der Schlange besetzt sind.

- Frame-Rate Independent Logic: Trennung von Spielgeschwindigkeit (Tick-Rate) und Rendering, um die Schlangengeschwindigkeit unabhängig von der Bildwiederholrate zu steuern.