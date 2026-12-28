---
title: 'Snake Classic'
description: 'The snake moves on a grid and grows with every bite. After a crash, you start over right away.'
image: '/games/snake-classic/images/snake-classic.png'
video: '/games/snake-classic/videos/snake-classic.mp4'
framework: 'SFML'
language: 'C++'
devtime: 'about 1 month'
githubLink: 'https://github.com/jjmercado/Snake_classic'
buildsystem: 'CMake'
downloads:
    windows: '/downloads/SnakeApp.zip'
    linux: '/downloads/SnakeApp.tar.gz'
tags:
    - C++
    - SFML
---

## The game

You steer a snake across a two-dimensional field. It grows with every item it eats, which makes it harder and harder to navigate.

- **Grid movement:** The snake moves in fixed steps on a grid and can only turn by 90 degrees.

- **Growth:** Whenever the head hits a piece of food, a new segment is added at the end.

- **Restart:** The game never really ends. It starts over as soon as the head touches the edge of the field or the snake's own body.

## Controls

- Snake: <kbd>W</kbd> (up), <kbd>S</kbd> (down), <kbd>A</kbd> (left) and <kbd>D</kbd> (right)

## Technical details

- **Data structures:** The segments are managed so that moving them along stays efficient.

- **Grid-based collision detection:** Positions on the grid are compared to detect hits between head and food or head and body.

- **Random spawning:** Food only appears on free cells that the snake doesn't occupy.

- **Frame rate independence:** Game speed (tick rate) and rendering are separate, so the snake moves at the same pace on any machine.
