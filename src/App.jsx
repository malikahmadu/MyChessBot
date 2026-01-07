import "./assets/styles/App.css";
import { Chessboard } from "react-chessboard";
import useChessGame from "./assets/hooks/useChessGame";

export default function App() {
  const { chessboardOptions, flipBoard } = useChessGame();

  return (
    <div className="chessboard">
      <button onClick={flipBoard}>Flip Board</button>
      <Chessboard options={chessboardOptions} />
    </div>
  );
}
