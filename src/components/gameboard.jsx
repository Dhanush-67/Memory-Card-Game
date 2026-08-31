import { useState } from "react";
// import { useEffect } from "react";
import { Card } from "./card";

export function Gameboard({ handleScoreUpdate }) {
  const [cards, setCards] = useState([
    "Pikachu",
    "Charizard",
    "Blastoise",
    "Venusaur",
    "Squirtle",
    "Jigglypuff",
    "Meowth",
    "Gengar",
    "Pidgey",
    "Electrode",
    "Caterpie",
    "Alakazam",
  ]);

  const [flippedCards, setFlippedCards] = useState(new Set());

  function shuffleCards() {
    const shuffled = [...cards].sort(() => Math.random() - 0.5);
    setCards(shuffled);
  }

  function handleCardClick(card) {
    if (flippedCards.has(card)) {
      setFlippedCards(new Set());
      handleScoreUpdate(0);
    } else {
      setFlippedCards((prev) => new Set(prev).add(card));
      handleScoreUpdate(1);
    }
    shuffleCards();
  }

  return (
    <div className="game-board">
      {cards.map((card) => (
        <Card key={card} card={card} onClick={() => handleCardClick(card)} />
      ))}
    </div>
  );
}
