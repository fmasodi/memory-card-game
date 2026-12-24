
import MemoryCard from "./MemoryCard";

export default function CardGrid({
  cards,
  onCardClick
}) {
  return (
    <div className="card-grid">
      {cards.map((pokemon) => (
        <MemoryCard
          key={pokemon.id}
          pokemon={pokemon}
          onCardClick={onCardClick}
        />
      ))}
    </div>
  );
}
