import { useState } from "react";
import { useEffect } from "react";
import { Card } from "./card";

export function Gameboard() {
  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);

  function handleCardClick(card) {
    setFlippedCards([...flippedCards, card]);
  }

  return (
    <div className="game-board">
      <Card card={{ name: "Card 1" }} onClick={handleCardClick} />
      <Card card={{ name: "Card 2" }} onClick={handleCardClick} />
      <Card card={{ name: "Card 3" }} onClick={handleCardClick} />
      <Card card={{ name: "Card 4" }} onClick={handleCardClick} />
      <Card card={{ name: "Card 5" }} onClick={handleCardClick} />
      <Card card={{ name: "Card 2" }} onClick={handleCardClick} />
      <Card card={{ name: "Card 3" }} onClick={handleCardClick} />
      <Card card={{ name: "Card 4" }} onClick={handleCardClick} />
      <Card card={{ name: "Card 5" }} onClick={handleCardClick} />
      <Card card={{ name: "Card 2" }} onClick={handleCardClick} />
      <Card card={{ name: "Card 3" }} onClick={handleCardClick} />
      <Card card={{ name: "Card 4" }} onClick={handleCardClick} />
    </div>
  );
}
