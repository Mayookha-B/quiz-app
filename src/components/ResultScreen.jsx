function ResultScreen({ score, total, onRestart }) {
  const percentage = Math.round((score / total) * 100);

  const getMessage = () => {
    if (percentage === 100) return "🏆 Perfect Score!";
    if (percentage >= 70) return "🎉 Great Job!";
    if (percentage >= 40) return "👍 Good Effort!";
    return "💪 Keep Practicing!";
  };

  return (
    <div className="screen">
      <h1>{getMessage()}</h1>
      <p>You scored <strong>{score}</strong> out of <strong>{total}</strong></p>
      <p>Percentage: <strong>{percentage}%</strong></p>
      <button onClick={onRestart}>Try Again</button>
    </div>
  );
}

export default ResultScreen;