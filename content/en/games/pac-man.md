---
title: 'Pac-Man'
description: 'A maze, four ghosts and power pellets. Invisible signs at the junctions show the ghosts which ways they can go.'
image: '/games/pac-man/images/pac-man.png'
video: '/games/pac-man/videos/pac-man.mp4'
framework: 'SFML'
language: 'C++'
devtime: 'about 3 months'
githubLink: 'https://github.com/jjmercado/Pac-Man'
buildsystem: 'CMake'
downloads:
    windows: '/downloads/Pac-Man.zip'
    linux: '/downloads/PacMan.tar.gz'
tags:
    - C++
    - SFML
---

## The game

You steer Pac-Man through a maze and try to eat all the pellets while avoiding four ghosts.

- **Tile-based navigation:** The whole world is a grid that limits movement and defines collisions with walls.

- **Power pellets:** Special items briefly turn the tables, so Pac-Man can eat the ghosts.

- **Warp tunnels:** Side exits take you straight to the opposite side of the maze.

## Controls

- Pac-Man: <kbd>W</kbd> (up), <kbd>S</kbd> (down), <kbd>A</kbd> (left), <kbd>D</kbd> (right)

## Technical details

- **Pathfinding:** "Signs" at the junctions offer the ghosts a random choice of the paths available there.

- **State machine:** It controls the different states of Pac-Man and the ghosts (chase, scatter, frightened).

- **Tilemap:** The maze is rendered efficiently from map data stored in an array.

- **Animation:** Sprite sheets open and close Pac-Man's mouth.
