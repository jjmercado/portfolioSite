---
title: 'Pong'
description: 'For two players on one keyboard. The closer the ball lands to the edge of the paddle, the steeper it bounces off.'
image: '/games/pong/images/pong.png'
video: '/games/pong/videos/pong.mp4'
framework: 'SFML'
language: 'C++'
devtime: 'about 1 month'
githubLink: 'https://github.com/jjmercado/Pong'
buildsystem: 'CMake'
downloads:
    windows: '/downloads/Pong.zip'
    linux: '/downloads/Pong.tar.gz'
tags:
    - C++
    - SFML
---

## The game

Pong is a table tennis duel in which the ball bounces off walls and paddles.

- **Bounce:** The ball bounces off the top and bottom edges and off the players' paddles.

- **Scoring:** You score a point when the ball crosses the line behind your opponent. The game ends once a set score is reached.

- **Game loop:** Input, game logic and rendering are cleanly separated for smooth gameplay.

## Controls

The game is made for two players on one keyboard:

- Left player: <kbd>W</kbd> (up) and <kbd>S</kbd> (down)
- Right player: arrow keys <kbd>Up</kbd> and <kbd>Down</kbd>

## Technical details

- **Vector reflection:** The angle depends on where the ball hits the paddle. The closer to the edge, the steeper it gets.

- **AABB collision detection:** Axis-aligned bounding boxes quickly and reliably detect contact between ball, walls and paddles.

- **UI and scoring:** SFML text components show the score and update it in real time.
