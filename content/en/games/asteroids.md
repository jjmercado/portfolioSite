---
title: 'Asteroids'
description: 'A spaceship, asteroids and plenty of vector math. Rocks you hit break into smaller, faster pieces.'
image: '/games/asteroids/images/Asteroids.png'
video: '/games/asteroids/videos/Asteroids.mp4'
framework: 'SFML'
language: 'C++'
devtime: 'about 1 month'
githubLink: 'https://github.com/jjmercado/Asteroids'
buildsystem: 'CMake'
downloads:
    windows: '/downloads/Asteroids.zip'
    linux: '/downloads/Asteroids.tar.gz'
tags:
    - C++
    - SFML
---

## The game

You steer a triangular spaceship through a two-dimensional asteroid field.

- **Screen wrapping:** Anything that leaves the edge of the screen reappears on the opposite side.

- **Destruction:** Large asteroids break into smaller, faster fragments when hit.

## Controls

- Spaceship: <kbd>W</kbd> (forward), <kbd>A</kbd> (rotate left), <kbd>D</kbd> (rotate right) and <kbd>Space</kbd> (shoot)

## Technical details

- **Vector physics:** Rotation and velocity are calculated with vector math.

- **Collision detection:** Hitboxes check for contact between shots, asteroids and the ship.

- **Game loop:** Input, logic updates and rendering are cleanly separated.

- **Resource management:** Textures are loaded and managed through SFML.
