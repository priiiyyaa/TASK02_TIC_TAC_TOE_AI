const HUMAN = "X";
const AI = "O";
const WIN_LINES = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
let board = Array(9).fill("");
let humanMark = HUMAN;
let aiMark = AI;
let gameOver = false;
let scores = { human: 0, ai: 0, draw: 0 };
let moveNumber = 0;
const boardElement = document.querySelector("#board");
const statusText = document.querySelector("#status-text");
const turnIndicator = document.querySelector("#turn-indicator");
const rematchButton = document.querySelector("#rematch");
const hint = document.querySelector("#hint");
function winnerOf(state) {
  for (const line of WIN_LINES) {
    const [a,b,c] = line;
    if (state[a] && state[a] === state[b] && state[a] === state[c]) return { mark: state[a], line };
  }
  return null;
}
function minimax(state, depth, maximizing, alpha, beta) {
  const winner = winnerOf(state);
  if (winner?.mark === aiMark) return 10 - depth;
  if (winner?.mark === humanMark) return depth - 10;
  if (state.every(Boolean)) return 0;
  if (maximizing) {
    let best = -Infinity;
    for (let i = 0; i < state.length; i++) if (!state[i]) {
      state[i] = aiMark;
      best = Math.max(best, minimax(state, depth + 1, false, alpha, beta));
      state[i] = ""; alpha = Math.max(alpha, best);
      if (beta <= alpha) break;
    }
    return best;
  }
  let best = Infinity;
  for (let i = 0; i < state.length; i++) if (!state[i]) {
    state[i] = humanMark;
    best = Math.min(best, minimax(state, depth + 1, true, alpha, beta));
    state[i] = ""; beta = Math.min(beta, best);
    if (beta <= alpha) break;
  }
  return best;
}
function findBestMove() {
  let bestScore = -Infinity;
  let bestMoves = [];
  for (let i = 0; i < board.length; i++) if (!board[i]) {
    board[i] = aiMark;
    const score = minimax(board, 0, false, -Infinity, Infinity);
    board[i] = "";
    if (score > bestScore) { bestScore = score; bestMoves = [i]; }
    else if (score === bestScore) bestMoves.push(i);
  }
  return bestMoves[Math.floor(Math.random() * bestMoves.length)];
}
function setStatus(text, mark = "", outcome = "") {
  statusText.textContent = text;
  turnIndicator.textContent = mark === HUMAN ? "×" : mark === AI ? "○" : outcome === "draw" ? "=" : "✓";
  turnIndicator.className = `turn-indicator ${mark === AI ? "o-turn" : mark === HUMAN ? "x-turn" : outcome === "draw" ? "draw-turn" : "win-turn"}`;
}
function render() {
  boardElement.replaceChildren();
  const winning = winnerOf(board);
  board.forEach((mark, index) => {
    const cell = document.createElement("button");
    cell.type = "button"; cell.className = `cell ${mark === HUMAN ? "x-cell" : mark === AI ? "o-cell" : ""} ${winning?.line.includes(index) ? "winning" : ""}`.trim();
    cell.setAttribute("role", "gridcell");
    cell.setAttribute("aria-label", `Row ${Math.floor(index / 3) + 1}, column ${index % 3 + 1}${mark ? `, ${mark}` : ", empty"}`);
    cell.textContent = mark === HUMAN ? "×" : mark === AI ? "○" : "";
    cell.disabled = Boolean(mark) || gameOver || (mark === "" && !humanCanMove());
    cell.addEventListener("click", () => humanMove(index));
    boardElement.append(cell);
  });
  document.querySelector("#human-score").textContent = scores.human;
  document.querySelector("#ai-score").textContent = scores.ai;
  document.querySelector("#draw-score").textContent = scores.draw;
  document.querySelector("#human-card").classList.toggle("active", !gameOver && currentMark() === humanMark);
  document.querySelector("#ai-card").classList.toggle("active", !gameOver && currentMark() === aiMark);
  rematchButton.disabled = !gameOver;
}
function currentMark() { return board.filter(Boolean).length % 2 === 0 ? HUMAN : AI; }
function humanCanMove() { return !gameOver && currentMark() === humanMark; }
function finishTurn() {
  const winner = winnerOf(board);
  if (winner) {
    gameOver = true;
    const humanWon = winner.mark === humanMark;
    if (humanWon) scores.human++; else scores.ai++;
    setStatus(humanWon ? "You found a way through! Nice play." : "Orbit takes this round. Try a new strategy!", "", "win");
    hint.textContent = humanWon ? "You beat an unbeatable AI! (Did a browser extension help?)" : "Every move was checked against the full game tree.";
    render(); return true;
  }
  if (board.every(Boolean)) {
    gameOver = true; scores.draw++;
    setStatus("A draw. Neither player could find an edge.", "", "draw");
    hint.textContent = "A perfect game ends in a draw. Want to go again?";
    render(); return true;
  }
  render(); return false;
}
function humanMove(index) {
  if (!humanCanMove() || board[index]) return;
  board[index] = humanMark; moveNumber++;
  if (finishTurn()) return;
  setStatus("Orbit is thinking…", aiMark);
  boardElement.querySelectorAll(".cell").forEach(cell => cell.disabled = true);
  window.setTimeout(() => {
    if (gameOver) return;
    board[findBestMove()] = aiMark;
    moveNumber++;
    if (finishTurn()) return;
    setStatus("Your turn", humanMark);
  }, 380);
}
function newGame() {
  board = Array(9).fill(""); gameOver = false; moveNumber = 0;
  setStatus("Your turn — you're " + (humanMark === HUMAN ? "×" : "○"), humanMark);
  hint.textContent = "Tip: Take a corner or the center to start strong.";
  render();
  if (humanMark === AI) {
    setStatus("Orbit goes first…", aiMark);
    boardElement.querySelectorAll(".cell").forEach(cell => cell.disabled = true);
    window.setTimeout(() => {
      if (gameOver || board.some(Boolean)) return;
      board[findBestMove()] = aiMark; moveNumber++;
      finishTurn(); setStatus("Your turn", humanMark);
    }, 380);
  }
}
function chooseSide(mark) {
  humanMark = mark; aiMark = mark === HUMAN ? AI : HUMAN;
  document.querySelector("#choose-x").classList.toggle("selected", mark === HUMAN);
  document.querySelector("#choose-o").classList.toggle("selected", mark === AI);
  document.querySelector("#choose-x").setAttribute("aria-pressed", String(mark === HUMAN));
  document.querySelector("#choose-o").setAttribute("aria-pressed", String(mark === AI));
  newGame();
}
document.querySelector("#new-game").addEventListener("click", newGame);
rematchButton.addEventListener("click", newGame);
document.querySelector("#choose-x").addEventListener("click", () => chooseSide(HUMAN));
document.querySelector("#choose-o").addEventListener("click", () => chooseSide(AI));
newGame();
