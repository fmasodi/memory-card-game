
export default function MemoryCard({
  pokemon,
  onCardClick
}) {
  return (
    <button
      className="memory-card"
      onClick={() => onCardClick(pokemon.id)}
    >
      <img
        src={pokemon.image}
        alt={pokemon.name}
        draggable="false"
      />

      <h3>{pokemon.name}</h3>

      <span className="pokemon-type">
        {pokemon.type}
      </span>
    </button>
  );
}
