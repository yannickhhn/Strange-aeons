# STRANGE AEONS

![Strange Aeons](journal-images/banner.png)

Author: Yannick Hantaniaina

[Play Strange Aeons](https://yannickhhn.github.io/Strange-aeons/)

> "That is not dead which can eternal lie,
> And with strange aeons even death may die."

## Description

Strange Aeons is a small top-down game inspired by H.P. Lovecraft's *The Call of Cthulhu*.

You are the entity that buried Cthulhu the first time. You forgot everything, including how you did it. Cthulhu's sailors still dream of him, and as long as they remember, he can wake when the stars align. Your goal is to make every sailor forget, then return to R'lyeh and bury him again.

### The world

The map is a polar grid of latitude rings and longitude lines over a dark field of stars. R'lyeh sits at the pole, in the center, where every line leads.

You are never drawn directly. You appear as a hole in the stars, and the grid lines bend toward you as you move.

### How to play

1. Sailors appear at random points on the map. Each run places them differently.
2. Move onto a sailor and it start following you.
3. Lead them to one of the six memory shrines where they can forget the call.
4. Once every sailor has forgotten, go to R'lyeh and bury Cthulhu (hold Enter).

Going to R'lyeh early does nothing. It will not sink while any sailor still remembers, and being near it drains your sanity fastest.


### Controls

| Key | Action |
|---|---|
| Arrow keys or WASD | Move |
| Enter | Start the game, Move on with the Dialogue,Purify sailors, Sink R'lyeh |

### Sanity

Sanity drops as you get closer to R'lyeh and while you carry sailors, since they still hear the call. Each shrine visit restores sanity. As sanity drops, the world stops being reliable:
- Fake sailor points appear. They never vanish.
- The entity shrinks so it's hard to find yourself.

### Winning and losing

Around R'lyeh, the stars slowly move into alignment. A run lasts about one minute.

- **Win:** every sailor has forgotten, and you bury Cthulhu before the stars align.
- **Lose:**  your sanity runs out, or the stars align first.


### Desired experience

The game should feel quiet, cold and uncertain. The player starts with no explanation and learns the rules by failing. At the end of the game, they get a hint that they've done this many times.

## Screenshots

![Cover screen with the title and controls](journal-images/cover-screen.png)

![Intro dialogue](journal-images/intro-dialogue.png)

![The map with R'lyeh, the shrines, the sailors and the sanity bar](journal-images/gameplay.png)

![Win dialogue after R'lyeh sinks](journal-images/win-dialogue.png)

![Ending screen](journal-images/ending-screen.png)

## Technical notes

| Tool | Use |
|---|---|
| JavaScript | Programming language |
| p5.js | Drawing, animation and input |
| HTML | Web page that runs the game |

## Attribution

- All visual assets are original and made by me.
- Font: [Pixelify Sans](https://github.com/eifetx/Pixelify-Sans), © 2021 The Pixelify Sans Project Authors, under the SIL Open Font License 1.1. The full license is in [assets/fonts/OFL.txt](assets/fonts/OFL.txt).
- This project uses [p5.js](https://p5js.org).
- The story and some quotes come from *The Call of Cthulhu* by H.P. Lovecraft (1928), which is in the public domain. Text from Project Gutenberg: https://www.gutenberg.org/ebooks/68283
- The feeling of nothingness and the monoliths were inspired by the game *Dawnfolk*.