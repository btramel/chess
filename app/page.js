"use client";

import { useChessGame } from "@/hooks/useChessGame";
import ChessBoard from "@/components/chess/ChessBoard";
import MoveHistory from "@/components/chess/MoveHistory";
import GameStatus from "@/components/chess/GameStatus";
import { useEffect, useState } from "react";

export default function Page() {
  const {
    game,
    history,
    playerColor,
    setPlayerColor,
    lastMove,
    status,
    onDrop,
    reset,
  } = useChessGame();

  const [width, setWidth] = useState(420);

  useEffect(() => {
    const handle = () =>
      setWidth(Math.min(420, window.innerWidth - 40));

    handle();
    window.addEventListener("resize", handle);

    return () => window.removeEventListener("resize", handle);
  }, []);

  if (!game) return <div className="min-h-screen bg-neutral-950" />;

  return (
    <main className="min-h-screen bg-neutral-950 text-white flex items-center justify-center p-6">
      <div className="w-full max-w-6xl grid md:grid-cols-2 gap-10">

        {/* LEFT */}
        <div className="space-y-4">
          <h1 className="text-5xl font-bold font- uppercase italic">
            Care for a game?
          </h1>

          <div className="flex gap-3">
            <div className="flex gap-2">
              <button
                onClick={() => setPlayerColor("white")}
                className={`px-4 py-2 rounded border ${playerColor === "white"
                    ? "bg-white text-black"
                    : "border-neutral-700"
                  }`}
              >
                Play White
              </button>

              <button
                onClick={() => setPlayerColor("black")}
                className={`px-4 py-2 rounded border ${playerColor === "black"
                    ? "bg-white text-black"
                    : "border-neutral-700"
                  }`}
              >
                Play Black
              </button>
            </div>


            <button
              onClick={reset}
              className="px-4 py-2 border border-neutral-700 rounded"
            >
              Reset
            </button>
          </div>

          <GameStatus status={status} />

          {lastMove && (
            <div className="text-sm text-neutral-400">
              Last move: {lastMove}
            </div>
          )}

          <MoveHistory history={history} />
        </div>

        {/* RIGHT */}
        <div className="flex justify-center">
          <ChessBoard
            game={game}
            onDrop={onDrop}
            orientation={playerColor}
            width={width}
          />
        </div>
      </div>
    </main>
  );
}