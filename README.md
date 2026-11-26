# Gridlock — Tic-Tac-Toe AI

A polished, browser-based Tic-Tac-Toe game built for **CodSoft Artificial Intelligence Internship — Task 2**. Play as X or O against an AI that uses minimax search with alpha-beta pruning to examine possible game outcomes and choose an optimal move.

## Run it

Open `index.html` in a modern browser. No installation, build step, server, API key, or account is required.

## Play

- You play first as **X** by default. Choose **O** to let the AI start.
- Select any empty square to make a move. Orbit responds after a short pause.
- **New game** clears the board; **Rematch** becomes available when the round ends.
- The scoreboard tracks wins, losses, and draws for the current page session.

## How the AI works

The board is represented as nine cells. Minimax recursively tries each available move for both players, scoring an AI win positively, a human win negatively, and a draw as zero. It prefers quicker wins and delays losses. Alpha-beta pruning skips branches that cannot improve the current choice, reducing the search work while preserving the optimal result. Since Tic-Tac-Toe has a small state space, the AI can search to the end of each line of play instantly.

With optimal play from both sides, a win is not possible; the best achievable result is a draw. The interface includes a rare-win message in case the board state changes unexpectedly.

## Project files

- `index.html` — semantic page structure
- `styles.css` — responsive visual design
- `app.js` — game state, minimax search, and interaction

## Suggested demo recording

Show the empty board, play a few moves and point out that Orbit blocks a threat. Then restart, choose O to show the AI taking the first move, and finish with the draw/win/loss status and scoreboard. Add the GitHub repository link to your LinkedIn video post and include `#codsoft`, as requested in the internship brief.
