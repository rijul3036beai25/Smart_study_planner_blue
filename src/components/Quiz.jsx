import { useState } from 'react';

const quizData = [
  { question: "What does 'DOM' stand for?", options: ["Document Object Model", "Data Object Method", "Digital Ordinance Model", "Document Oriented Markup"], answer: 0 },
  { question: "Which method saves data in the browser permanently?", options: ["sessionStorage", "cookies", "localStorage", "cacheStorage"], answer: 2 },
  { question: "Which CSS property changes text color?", options: ["background-color", "color", "font-style", "text-decoration"], answer: 1 },
  { question: "Which symbol is used for comments in JavaScript?", options: ["<!-- -->", "//", "**", "##"], answer: 1 },
  { question: "What does 'CSS' stand for?", options: ["Cascading Style Sheets", "Computer Styling System", "Creative Style Syntax", "Colorful Style Sheets"], answer: 0 },
  { question: "Which hook is used to manage state in React?", options: ["useEffect", "useState", "useRef", "useMemo"], answer: 1 },
  { question: "What is the correct file extension for JavaScript files?", options: [".js", ".java", ".jsx", ".javascript"], answer: 0 },
];

export default function Quiz() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showResult, setShowResult] = useState(false);

  const question = quizData[currentIndex];

  function handleAnswer(idx) {
    if (selected !== null) return;
    setSelected(idx);
    if (idx === question.answer) setScore(s => s + 1);
  }

  function handleNext() {
    if (currentIndex + 1 < quizData.length) {
      setCurrentIndex(i => i + 1);
      setSelected(null);
    } else {
      setShowResult(true);
    }
  }

  function handleRestart() {
    setCurrentIndex(0);
    setScore(0);
    setSelected(null);
    setShowResult(false);
  }

  if (showResult) {
    const percent = Math.round((score / quizData.length) * 100);
    return (
      <div className="panel quiz-result">
        <div className="quiz-emoji">{percent >= 70 ? '🎉' : percent >= 40 ? '👍' : '📖'}</div>
        <h2>Quiz Complete!</h2>
        <p className="quiz-score-text">You scored {score} out of {quizData.length}</p>
        <div className="progress-bar big">
          <div className="progress-fill" style={{ width: `${percent}%` }}></div>
        </div>
        <button className="btn-primary mt" onClick={handleRestart}>🔄 Restart Quiz</button>
      </div>
    );
  }

  return (
    <div className="panel">
      <div className="quiz-progress-label">
        Question {currentIndex + 1} of {quizData.length}
      </div>
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${((currentIndex) / quizData.length) * 100}%` }}></div>
      </div>

      <h3 className="quiz-question">{question.question}</h3>

      <div className="quiz-options">
        {question.options.map((opt, idx) => {
          let cls = 'quiz-option-btn';
          if (selected !== null) {
            if (idx === question.answer) cls += ' correct';
            else if (idx === selected) cls += ' wrong';
          }
          return (
            <button key={idx} className={cls} disabled={selected !== null} onClick={() => handleAnswer(idx)}>
              {opt}
            </button>
          );
        })}
      </div>

      {selected !== null && (
        <div className="quiz-footer">
          <p className={selected === question.answer ? 'feedback-correct' : 'feedback-wrong'}>
            {selected === question.answer ? '✅ Correct!' : `❌ Correct answer: ${question.options[question.answer]}`}
          </p>
          <button className="btn-primary" onClick={handleNext}>
            {currentIndex + 1 < quizData.length ? 'Next Question →' : 'See Results'}
          </button>
        </div>
      )}
    </div>
  );
}