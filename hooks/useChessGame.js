"use client";

import { useEffect, useState } from "react";
import { Chess } from "chess.js";
import { OPENINGS } from "@/lib/chess/openings";
import { getBestMove } from "@/lib/chess/engine";

export function useChessGame() {
  const [game, setGame] = useState(null);
  const [history, setHistory] = useState([]);
  const [lastMove, setLastMove] = useState(null);
  const [status, setStatus] = useState(null);
  const [playerColor, setPlayerColor] = useState("white");
  const [activeOpening, setActiveOpening] = useState(null);

  /* ---------- INIT ---------- */
  useEffect(() => {
    setGame(new Chess());
  }, []);

  /* ---------- RESET ---------- */
  function reset() {
    setGame(new Chess());
    setHistory([]);
    setLastMove(null);
    setStatus(null);
  }

  /* ---------- STATUS ---------- */
  function detectStatus(g) {
    if (g.isCheckmate()) return "Checkmate";
    if (g.isStalemate()) return "Stalemate";
    if (g.isDraw()) return "Draw";
    return null;
  }

  /* ---------- OPENINGS ---------- */
 function getOpeningLine(playerColor, firstUserMove) {
  if (playerColor === "black") {
    return Math.random() > 0.5
      ? OPENINGS.white.london
      : OPENINGS.white.jobava;
  }

  if (firstUserMove === "e4") return OPENINGS.black.caroKann;
  if (firstUserMove === "d4") return OPENINGS.black.indian;

  return OPENINGS.black.caroKann;
}

  /* ---------- BOT MOVE ---------- */
  function botMove(currentGame, hist) {
    const engine = new Chess(currentGame.fen());

    if (engine.isGameOver()) return;

    const isPlayerWhite = playerColor === "white";

    const isEngineTurn =
      (engine.turn() === "w" && !isPlayerWhite) ||
      (engine.turn() === "b" && isPlayerWhite);

    if (!isEngineTurn) return;

    let move = null;

    const firstUserMove =
      playerColor === "white"
        ? hist[0]
        : hist[1] || hist[0];

const opening = getOpeningLine(playerColor, firstUserMove);


    if (!activeOpening) {
  setActiveOpening(opening);
}

  const engineMoveIndex = Math.floor(hist.length / 2);

    /* ---------- OPENING PHASE ---------- */
    if (engineMoveIndex < 3) {
const bookMove = opening?.moves?.[engineMoveIndex];

      if (bookMove) {
        const candidate = engine.move(bookMove);
        if (candidate) move = candidate;
      }
    }

    /* ---------- MINIMAX ---------- */
    if (!move) {
      const isEngineWhite = playerColor === "black";
      const bestMove = getBestMove(engine, isEngineWhite);

      if (bestMove) {
        move = engine.move(bestMove);
      }
    }

    if (!move) return;

    const newHist = [...hist, move.san];

    setGame(engine);
    setHistory(newHist);
    setLastMove(move.san);
    setStatus(detectStatus(engine));
  }

  /* ---------- PLAYER MOVE ---------- */
  function onDrop(source, target) {
    if (!game) return false;

    const engine = new Chess(game.fen());

    const move = engine.move({
      from: source,
      to: target,
      promotion: "q",
    });

    if (!move) return false;

    const newHist = [...history, move.san];

    setGame(engine);
    setHistory(newHist);
    setLastMove(move.san);
    setStatus(detectStatus(engine));

    setTimeout(() => {
      botMove(engine, newHist);
    }, 250);

    return true;
  }

  /* ---------- HANDLE COLOR CHANGE ---------- */
  useEffect(() => {
    if (!game) return;

    const freshGame = new Chess();

    setGame(freshGame);
    setHistory([]);
    setLastMove(null);
    setStatus(null);

    // engine plays first if user is black
    if (playerColor === "black") {
      setTimeout(() => {
        botMove(freshGame, []);
      }, 700);
    }
  }, [playerColor]);

  return {
    game,
    history,
    playerColor,
    setPlayerColor,
    activeOpening,
    lastMove,
    status,
    onDrop,
    reset,
  };
}