export function cpuMove(chessGame) {
  if (chessGame.isGameOver()) {
    return;
  }

  const possibleMoves = chessGame.moves();

  const randomMove =
    possibleMoves[Math.floor(Math.random() * possibleMoves.length)];

  chessGame.move(randomMove);
}

export function tryPlayerMove(chessGame, sourceSquare, targetSquare) {
  chessGame.move({
    from: sourceSquare,
    to: targetSquare,
    promotion: "q",
  });
}
