"use client";

import { Chessboard } from "react-chessboard";

export default function ChessBoard({
  game,
  onDrop,
  orientation,
  width,
}) {
  if (!game) return null;

  return (
    <div className="rounded-xl overflow-hidden border border-neutral-800 shadow-2xl">
      <Chessboard
        position={game.fen()}
        onPieceDrop={onDrop}
        boardOrientation={orientation}
        boardWidth={width}
      />
    </div>
  );
}