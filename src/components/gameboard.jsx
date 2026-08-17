import { useState } from "react";

export function Gameboard() {
  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);

  function handleCardClick(card) {
    setFlippedCards([...flippedCards, card]);
  }

  return (
    <div className="game-board">
      <p>Game board will go here</p>
    </div>
  );
}
