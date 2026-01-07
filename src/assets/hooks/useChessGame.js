import { useRef, useState } from "react";
import { Chess } from "chess.js";
import { cpuMove, tryPlayerMove } from "../game/chessRules";

export default function useChessGame() {
  const chessGameRef = useRef(new Chess());
  const chessGame = chessGameRef.current;

  const [boardOrientation, setBoardOrientation] = useState("white");
  const [chessPosition, setChessPosition] = useState(chessGame.fen());

  function cpuMoves() {
    cpuMove(chessGame);
    setChessPosition(chessGame.fen());
  }

  function onPieceDrop({ sourceSquare, targetSquare }) {
    if (!targetSquare) return false;

    try {
      tryPlayerMove(chessGame, sourceSquare, targetSquare);

      setChessPosition(chessGame.fen());
      setTimeout(cpuMoves, 500);

      return true;
    } catch {
      return false;
    }
  }

  function flipBoard() {
    setBoardOrientation((prev) => (prev === "white" ? "black" : "white"));
  }

  const chessboardOptions = {
    allowDragging: true,
    allowDrawingArrows: true,

    boardOrientation,
    position: chessPosition,
    onPieceDrop,

    id: "play-vs-random", 
  };

  return { chessboardOptions, flipBoard };
}
