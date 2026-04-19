import { Chess } from "chess.js";

/* ---------- evaluation ---------- */

const VALUES = {
  p: 1,
  n: 3,
  b: 3,
  r: 5,
  q: 9,
  k: 0,
};

export function evaluateBoard(game) {
  let score = 0;

  for (let row of game.board()) {
    for (let piece of row) {
      if (!piece) continue;

      const val = VALUES[piece.type];
      score += piece.color === "w" ? val : -val;
    }
  }

  return score;
}

/* ---------- minimax ---------- */

export function minimax(game, depth, isMaximizing) {
  if (depth === 0 || game.isGameOver()) {
    return evaluateBoard(game);
  }

  const moves = game.moves();

  if (isMaximizing) {
    let maxEval = -Infinity;

    for (let move of moves) {
      const next = new Chess(game.fen());
      next.move(move);

      const evalScore = minimax(next, depth - 1, false);
      maxEval = Math.max(maxEval, evalScore);
    }

    return maxEval;
  } else {
    let minEval = Infinity;

    for (let move of moves) {
      const next = new Chess(game.fen());
      next.move(move);

      const evalScore = minimax(next, depth - 1, true);
      minEval = Math.min(minEval, evalScore);
    }

    return minEval;
  }
}

/* ---------- best move ---------- */

export function getBestMove(game, isEngineWhite) {
  const moves = game.moves();

  let bestMove = null;
  let bestValue = isEngineWhite ? -Infinity : Infinity;

  for (let move of moves) {
    const next = new Chess(game.fen());
    next.move(move);

    const value = minimax(next, 1, !isEngineWhite);

    if (isEngineWhite) {
      if (value > bestValue) {
        bestValue = value;
        bestMove = move;
      }
    } else {
      if (value < bestValue) {
        bestValue = value;
        bestMove = move;
      }
    }
  }

  return bestMove;
}