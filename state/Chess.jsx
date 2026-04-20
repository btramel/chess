import ChessBoard from '@/components/chess/ChessBoard'
import GameStatus from '@/components/chess/GameStatus'
import MoveHistory from '@/components/chess/MoveHistory'
import { useChessGame } from '@/hooks/useChessGame'
import React, { useEffect, useState } from 'react'

const Chess = () => {
   const {
    game,
    history,
    playerColor,
    setPlayerColor,
    activeOpening,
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

  const fullMoveIndex = Math.floor(history.length / 2);
  const commentary =
  activeOpening?.commentary?.[fullMoveIndex] || "";

  if (!game) return <div className="min-h-screen bg-neutral-950" />;

    return (
  <>
        <div className="space-y-4 text-center">
          <p className="font-bold">
            Care for a game?
          </p>
          {commentary && fullMoveIndex < 3 && (
            <p className="text-neutral-300">{commentary}</p>
          )}

          <div className="flex justify-center">
          <ChessBoard
            game={game}
            onDrop={onDrop}
            orientation={playerColor}
            width={width}
          />
        </div>

          <div className="flex gap-3 items-center justify-center">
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
              className="px-4 py-2 rounded"
            >
              Reset
            </button>
          </div>

          <GameStatus status={status} />

          <div className="flex flex-col text-center gap-2">
            {lastMove && (
              <div className="text-sm text-neutral-400">
                Last move: {lastMove}
              </div>
            )}
            <MoveHistory history={history} />
          </div>
        </div>

   
        
        </>
  )
}

export default Chess
