import { Gameboard } from "./gameboard.jsx";

export function Homepage() {
  return (
    <div>
      <h1>Memory Card Game</h1>
      <div className="scoreboard">
        <p>Score: 0</p>
        <p>Best Score: 0</p>
      </div>
      <hr class="full-width-line"></hr>
      <Gameboard />
    </div>
  );
}
