export function Card({ card, onClick }) {
  return (
    <div className="card" onClick={() => onClick(card)}>
      <p>{card.name}</p>
    </div>
  );
}
