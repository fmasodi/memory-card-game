
export default function Scoreboard({
  score,
  bestScore,
  total
}) {
  return (
    <div className="scoreboard">
      <div className="score-card">
        <h2>Current Score</h2>
        <span>{score} / {total}</span>
      </div>

      <div className="score-card">
        <h2>🏆 Best Score</h2>
        <span>{bestScore}</span>
      </div>
    </div>
  );
}
