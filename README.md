# Fruit Drop: Juicy Merge Game

![Fruit Drop](docs/banner.png)

A physics merge puzzle for the browser. Drop fruit into the crate, join two of a kind, and grow a cherry into a giant watermelon. Plain HTML, CSS and JavaScript with Canvas 2D: no framework, no build step, no dependencies.

| | | | |
|---|---|---|---|
| ![Combo](docs/combo.jpg) | ![Bomb](docs/bomb.jpg) | ![Watermelon](docs/watermelon.jpg) | ![Crate shop](docs/shop.jpg) |

## Features

- 30 fruits to unlock, each with a living face that blinks, laughs and frowns
- Levels, combos and a best score
- Four power-ups: Bomb, Upgrade, Shake and Sweep, refilled at every new level
- Eight crates to buy with coins earned in play
- Orchard scenes that change from morning to noon, sunset and night
- English, Spanish, Portuguese, French and German
- Works on phones and desktop, in portrait and landscape
- No ads, no tracking; progress stays in the player's own browser

## Controls

| | Aim | Drop | Pause |
|---|---|---|---|
| Touch | Slide a finger | Let go | Pause button |
| Mouse | Move | Click | Pause button |
| Keyboard | Left / Right or A / D | Space | P |

## Run it on your computer

The game loads its sounds as separate files, so open it through a small local server:

```bash
python -m http.server 8000
```

Then visit <http://localhost:8000>.

## Put it online with GitHub Pages

1. Open the repository's **Settings**, then **Pages**.
2. Under **Source**, choose **Deploy from a branch**.
3. Choose the **main** branch and the **/ (root)** folder, then **Save**.

The game's address appears on the same page after a minute or two.

## What is where

```
index.html        page, loading bar and the game's markup
css/style.css     interface
js/boot.js        loads everything behind the loading bar
js/platform.js    saving, pause and browser language
js/text.js        all words, in five languages
js/art.js         the 30 fruits and their faces
js/scene.js       orchard backgrounds
js/crates.js      the eight crates
js/sound.js       music and sound effects
js/game.js        physics, rules and interface
audio/  fonts/    sounds and typefaces
docs/             pictures for this page
```

## Licence and credits

The game's code, artwork and melody are **not** open source: see [LICENSE](LICENSE). Sounds, instruments and fonts by others keep their own licences, listed in [CREDITS.md](CREDITS.md).
