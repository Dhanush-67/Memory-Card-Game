import { Gameboard } from "./gameboard.jsx";
import { useState } from "react";

export function Homepage() {
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);

  function handleScoreUpdate(newScore) {
    setScore(newScore);
    if (newScore > bestScore) {
      setBestScore(newScore);
    }
  }
  return (
    <div>
      <h1>Memory Card Game</h1>
      <div className="scoreboard">
        <p>Score: {score}</p>
        <p>Best Score: 0</p>
      </div>
      <hr class="full-width-line"></hr>
      <Gameboard />
    </div>
  );
}
