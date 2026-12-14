# Tic Tac Toe

Two players share one device. Enter names for X and O or leave either field blank to play with the marks alone. X starts. Names lock after the first move and can be changed before the next game.

## Moves and matches

- Select a square with a pointer or use Tab and Enter.
- Choose a move to rewind. Playing from that position replaces the later moves.
- **New game** archives a played board and keeps both names. Expand an entry under **Match history** to review the result and each move by row and column.
- Reloading the page clears the names, board and all match history. Nothing is stored on a server or in browser storage.

## Run locally

Use Node.js 24.15 or newer in the 24.x series. If you use nvm, run `nvm install` in the repository to select the version from `.nvmrc`.

```sh
npm ci
npm start
```

Open [the game](http://localhost:3000). The app uses React 19 and Vite 8.

## Verify and build

Run `npm test` for regression tests and `npm run build` for the production files in `build/`.
