# Classic Snake

[![Classic Snake CI](https://github.com/milospopovic999/Classic-Snake/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/milospopovic999/Classic-Snake/actions/workflows/ci.yml)

🎮 **[Play Online](https://milospopovic999.github.io/Classic-Snake/)**

A retro browser game built with vanilla JavaScript, HTML5 Canvas and CSS. Guide a three-segment snake across a 20 × 20 board, collect the pulsing red food and try to fill all 400 cells.

![Pixel-art jungle background from Classic Snake](assets/background.png)

## Play locally

1. Clone the repository or download the source code.
2. Open the project folder in VS Code.
3. Install the Live Server extension if needed.
4. Right-click `index.html` and select **Open with Live Server**.
5. Press **Enter** to start playing.

The game uses ES modules and requires a local HTTP server.
No npm dependencies or build step are required to play.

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

| File                 | Purpose                                        |
| -------------------- | ---------------------------------------------- |
| `index.html`         | Game layout, canvas and overlay screens        |
| `styles.css`         | Styling, typography and animations             |
| `script.js`          | Game loop, rendering, input and game state     |
| `gameLogic.js`       | Scoring, victory and collision detection       |
| `assets/`            | Background, Jersey 10 font and favicon         |
| `tests/`             | Unit tests for game logic                      |
| `.github/workflows/` | CI/CD workflows and GitHub Pages deployment    |
| `package.json`       | Project metadata, dependencies and npm scripts |
| `package-lock.json`  | Locked dependency versions                     |

## Development

### Requirements

- Node.js 24
- npm

### Install dependencies

```bash
npm ci
```

### Available commands

| Command                | Description                              |
| ---------------------- | ---------------------------------------- |
| `npm run lint`         | Run ESLint                               |
| `npm run format`       | Format files with Prettier               |
| `npm run format:check` | Check code formatting                    |
| `npm test`             | Run unit tests with Vitest               |
| `npm run check`        | Run linting, formatting checks and tests |

## CI/CD

GitHub Actions automatically runs ESLint, Prettier and Vitest
on every push and pull request targeting `main`.

After all checks pass on `main`, the game is automatically
deployed to GitHub Pages.
