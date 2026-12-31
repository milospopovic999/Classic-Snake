# Classic Snake

A retro browser game built with vanilla JavaScript, HTML5 Canvas and CSS. Guide a three-segment snake across a 20 × 20 board, collect the pulsing red food and try to fill all 400 cells.

![Pixel-art jungle background from Classic Snake](assets/background.png)

## Play locally

1. Download the source ZIP from [v0.1.0](https://github.com/milospopovic999/Classic-Snake/releases/tag/v0.1.0) or clone the repository.
2. Extract the ZIP if needed and open `index.html` in a desktop browser. Keep the `assets` folder alongside it.
3. Press **Enter** to start. The snake moves right immediately.

No package installation or build step is required. For development, open the project folder in VS Code and run `index.html` with Live Server.

## Controls

| Action              | Keys   |
| ------------------- | ------ |
| Start or play again | Enter  |
| Turn up             | ↑ or W |
| Turn down           | ↓ or S |
| Turn left           | ← or A |
| Turn right          | → or D |

The snake moves five cells per second. You can turn once per move. Direct reversals are blocked.

## Scoring and victory

Each piece of food adds one segment and **10 points**. Hitting a wall or your own body ends the round. You can move into the cell the tail vacates on that turn.

Fill the board to win. With three starting segments, a perfect game takes 397 pieces of food and earns **3,970 points**.

## Project files

| File         | Purpose                                                          |
| ------------ | ---------------------------------------------------------------- |
| `index.html` | Canvas, score display and start, defeat and victory screens      |
| `styles.css` | Layout, pixel typography and blinking prompts                    |
| `script.js`  | Keyboard input, movement, collisions, food, scoring and restarts |
| `assets/`    | Jungle background and PixelPurl font                             |
