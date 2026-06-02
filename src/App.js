import { useState } from "react";
import StartScreen from "./components/StartScreen";
import Question from "./components/Question";
import ResultScreen from "./components/ResultScreen";
import questions from "./data/questions";
import "./App.css";

function App() {
  const [screen, setScreen] = useState("start"); // start | quiz | result
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);

  const handleAnswer = (selectedAnswer) => {
    if (selectedAnswer === questions[currentIndex].answer) {
      setScore(score + 1);
    }
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setScreen("result");
    }
  };

  const restartQuiz = () => {
    setScreen("start");
    setCurrentIndex(0);
    setScore(0);
  };

  return (
    <div className="app">
      {screen === "start" && (
        <StartScreen onStart={() => setScreen("quiz")} />
      )}
      {screen === "quiz" && (
        <Question
          data={questions[currentIndex]}
          questionNumber={currentIndex + 1}
          total={questions.length}
          onAnswer={handleAnswer}
        />
      )}
      {screen === "result" && (
        <ResultScreen
          score={score}
          total={questions.length}
          onRestart={restartQuiz}
        />
      )}
    </div>
  );
}

export default App;
