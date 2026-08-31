import { useEffect } from "react";

export function Card({ card, onClick }) {
  useEffect(() => {
    fetchImage(card);
  }, [card]);

  return (
    <div className="card" onClick={onClick}>
      {/* <p>{card.name}</p> */}
      <img id={card} alt={card} />
    </div>
  );
}

async function fetchImage(cardName) {
  try {
    const response = await fetch(
      `https://pokeapi.co/api/v2/pokemon/${cardName}`,
    );
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    const data = await response.json();
    const imageUrl = data.sprites.front_default;
    const imgElement = document.getElementById(cardName);
    imgElement.src = imageUrl;
  } catch (error) {
    console.error("Error fetching image:", error);
  }
}
