import { useState, useEffect } from "react";

function Timer({ onTimeUp, resetKey }) {
  const [timeLeft, setTimeLeft] = useState(15);

  useEffect(() => {
    setTimeLeft(15); // reset on new question
  }, [resetKey]);

  useEffect(() => {
    if (timeLeft === 0) {
      onTimeUp();
      return;
    }
    const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    return () => clearTimeout(timer);
  }, [timeLeft]);

  return (
    <div className={`timer ${timeLeft <= 5 ? "danger" : ""}`}>
      ⏱️ {timeLeft}s
    </div>
  );
}

export default Timer;
