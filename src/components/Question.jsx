import Timer from "./Timer";

function Question({ data, questionNumber, total, onAnswer }) {
  return (
    <div className="screen">
      <div className="question-header">
        <span>Question {questionNumber}/{total}</span>
        <Timer onTimeUp={() => onAnswer(null)} resetKey={questionNumber} />
      </div>
      <h2>{data.question}</h2>
      <div className="options">
        {data.options.map((option, index) => (
          <button key={index} onClick={() => onAnswer(option)}>
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Question;
