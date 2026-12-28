---
title: 'Asteroids'
description: 'Raumschiff, Asteroiden und viel Vektorrechnung. Getroffene Brocken zerfallen in kleinere, schnellere Stücke.'
image: '/games/asteroids/images/Asteroids.png'
video: '/games/asteroids/videos/Asteroids.mp4'
framework: 'SFML'
language: 'C++'
devtime: 'ca. 1 Monat'
githubLink: 'https://github.com/jjmercado/Asteroids'
buildsystem: 'CMake'
downloads:
    windows: '/downloads/Asteroids.zip'
    linux: '/downloads/Asteroids.tar.gz'
tags:
    - C++
    - SFML
---

## Das Spielprinzip

Der Spieler steuert ein dreieckiges Raumschiff in einem zweidimensionalen Asteroidenfeld. Die Besonderheit liegt in der Steuerung und der Physik:

- **Wrapping-World:** Objekte, die den Bildschirmrand verlassen, erscheinen auf der gegenüberliegenden Seite wieder (Screen Wrapping).

- **Zerstörung:** Große Asteroiden zerfallen bei Treffern in kleinere, schnellere Fragmente.

## Steuerung

- Raumschiff: Taste <kbd>W</kbd> (vorwärts), <kbd>A</kbd> (links Rotieren), <kbd>D</kbd> (rechts Rotieren) und <kbd>Leertaste</kbd> (schießen)

## Technische Highlights & Features

- **Vektorphysik:** Berechnung Rotation und Geschwindigkeit basierend auf vektorieller Mathematik.

- **Kollisionserkennung:** Implementierung von Hitboxen, um Interaktionen zwischen Geschossen, Asteroiden und dem Schiff zu prüfen.

- **Game Loop:** Ein sauberer Game-Loop zur Trennung von Input-Verarbeitung, Logik-Update und Rendering.

- **Ressourcenmanagement:** Laden und Verwalten von Texturen über SFML.