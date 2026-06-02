function StartScreen({ onStart }) {
  return (
    <div className="screen">
      <h1>🧠 Quiz App</h1>
      <p>Test your knowledge in Web Development & CS basics</p>
      <p>⏱️ 15 seconds per question</p>
      <button onClick={onStart}>Start Quiz</button>
    </div>
  );
}

export default StartScreen;
