import { Gameboard } from "./gameboard.jsx";
import { useState } from "react";

export function Homepage() {
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);

  function handleScoreUpdate(number) {
    if (number === 0) {
      setScore(0);
      return;
    }
    const newScore = score + 1;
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
        <p>Best Score: {bestScore}</p>
      </div>
      <hr className="full-width-line"></hr>
      <Gameboard handleScoreUpdate={handleScoreUpdate} />
    </div>
  );
}
