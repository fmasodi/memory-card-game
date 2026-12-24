
import { useState, useEffect } from "react";
import Header from "./components/Header";
import Scoreboard from "./components/Scoreboard";
import CardGrid from "./components/CardGrid";
import "./styles/App.css";

const TOTAL_CARDS = 12;

function shuffleCards(cards) {
  const shuffled = [...cards];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [shuffled[i], shuffled[j]] = [
      shuffled[j],
      shuffled[i],
    ];
  }

  return shuffled;
}

export default function App() {
  const [cards, setCards] = useState([]);
  const [clickedCards, setClickedCards] = useState([]);
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function fetchPokemon() {
      try {
        const requests = Array.from(
          { length: TOTAL_CARDS },
          (_, index) =>
            fetch(
              `https://pokeapi.co/api/v2/pokemon/${index + 1}`
            ).then((response) => {
              if (!response.ok) {
                throw new Error("Unable to load Pokémon");
              }
              return response.json();
            })
        );

        const results = await Promise.all(requests);

        const pokemonCards = results.map((pokemon) => ({
          id: pokemon.id,
          name: pokemon.name,
          image:
            pokemon.sprites.other["official-artwork"]
              .front_default || pokemon.sprites.front_default,
          type: pokemon.types[0].type.name,
        }));

        setCards(shuffleCards(pokemonCards));
      } catch {
        setError("Failed to load Pokémon. Please refresh.");
      } finally {
        setLoading(false);
      }
    }

    fetchPokemon();
  }, []);

  function handleCardClick(id) {
    if (score === TOTAL_CARDS) return;

    if (clickedCards.includes(id)) {
      setClickedCards([]);
      setScore(0);
      setMessage("Game over! Try again.");
    } else {
      const newScore = score + 1;

      setClickedCards([...clickedCards, id]);
      setScore(newScore);
      setBestScore((previous) =>
        Math.max(previous, newScore)
      );

      if (newScore === TOTAL_CARDS) {
        setMessage("Congratulations! You won!");
      } else {
        setMessage("Great job! Keep going.");
      }
    }

    setCards(shuffleCards(cards));
  }

  function restartGame() {
    setScore(0);
    setClickedCards([]);
    setMessage("");
    setCards(shuffleCards(cards));
  }

  return (
    <main className="app">
      <Header />

      <Scoreboard
        score={score}
        bestScore={bestScore}
        total={TOTAL_CARDS}
      />

      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{
            width: `${(score / TOTAL_CARDS) * 100}%`,
          }}
        />
      </div>

      <p className="game-message" aria-live="polite">
        {message}
      </p>

      {loading && <p>Loading Pokémon...</p>}

      {error && <p className="error">{error}</p>}

      {!loading && !error && (
        <CardGrid
          cards={cards}
          onCardClick={handleCardClick}
        />
      )}

      <button
        className="restart-button"
        onClick={restartGame}
        disabled={loading || Boolean(error)}
      >
        Restart Game
      </button>

      <footer>
        <p>Designed and developed by Farhat Masodi</p>
        <p>The Odin Project | React Memory Card Game</p>
      </footer>
    </main>
  );
}
