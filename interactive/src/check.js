import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import './App.css'
const questions = [
  { question: "What is the capital of France?", choices: ["Berlin", "Madrid", "Paris", "Lisbon"], answer: 2 },
  { question: "Which language is primarily spoken in Brazil?", choices: ["Spanish", "Portuguese", "French", "German"], answer: 1 },
  { question: "What is the largest planet in our Solar System?", choices: ["Earth", "Jupiter", "Mars", "Saturn"], answer: 1 },
  { question: "Who wrote 'To Kill a Mockingbird'?", choices: ["Harper Lee", "F. Scott Fitzgerald", "George Orwell", "Mark Twain"], answer: 0 },
  { question: "What is the smallest prime number?", choices: ["0", "1", "2", "3"], answer: 2 },
  { question: "In what year did World War II end?", choices: ["1942", "1945", "1948", "1950"], answer: 1 },
  { question: "Which element has the chemical symbol 'O'?", choices: ["Gold", "Oxygen", "Osmium", "Oganesson"], answer: 1 },
  { question: "Which country is known as the Land of the Rising Sun?", choices: ["China", "Japan", "Thailand", "South Korea"], answer: 1 },
  { question: "What is the largest ocean on Earth?", choices: ["Indian Ocean", "Arctic Ocean", "Atlantic Ocean", "Pacific Ocean"], answer: 3 },
  { question: "Which planet is known as the Red Planet?", choices: ["Mercury", "Venus", "Earth", "Mars"], answer: 3 }
];

function QuizApp() {
  const [currentIndex, setCurrentIndex] = useState(0); 
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [showQuiz, setShowQuiz] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);

  useEffect(() => {
    if (showQuiz && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(timer);//// i don't get it
    }
    if (timeLeft === 0) endQuiz();
  }, [timeLeft, showQuiz]);

  const shuffleQuestions = () => {
    return questions.sort(() => Math.random() - 0.5);
  };

  const startQuiz = () => {
    setCurrentIndex(0);
    setScore(0);
    setTimeLeft(60);
    shuffleQuestions();
    setShowQuiz(true);
  };

  const loadNextQuestion = () => {
    setCurrentIndex((prev) => prev + 1);
    setSelectedAnswer(null);
    setIsAnswered(false);
  };

  const selectAnswer = (index) => {
    if (!isAnswered) {
      setSelectedAnswer(index);
      setIsAnswered(true);
      if (index === questions[currentIndex].answer) {
        setScore((prev) => prev + 1);
      }
    }
  };

  const endQuiz = () => {
    setShowQuiz(false);
  };

  return (
    <div id="quiz-container">
      {!showQuiz ? (
        <>
          <h2>Welcome to the Quiz!</h2>
          <button id="start-btn" onClick={startQuiz}>Start Quiz</button>
        </>
      ) : (
        <>
          <h2>{questions[currentIndex].question}</h2>
          <ul id="choices">
            {questions[currentIndex].choices.map((choice, i) => (
              <li
                key={i}
                className={ // ""
                  isAnswered // Checks if the current question has been answered.
                    ? i === questions[currentIndex].answer // If true, checks if the choice (at index `i`) is the correct answer.
                      ? 'correct' // If `i` matches the correct answer, assigns the class `correct`.
                      : selectedAnswer === i // If `i` is not the correct answer, checks if `i` is the user’s selected answer.
                      ? 'incorrect' // If the user selected this incorrect answer, assigns the class `incorrect`.
                      : '' // If `i` is neither the correct answer nor the selected answer, assigns no class.
                    : '' // If `isAnswered` is false, assigns no class.
                }
                onClick={() => selectAnswer(i)}
              >
                {choice}
              </li>
            ))}
          </ul>
          {isAnswered && (
            <button id="next-btn" onClick={loadNextQuestion} disabled={currentIndex >= questions.length - 1}>
              Next
            </button>
          )}
          <div id="timer">Time left: {timeLeft}</div>
          <div id="progress">{`${currentIndex + 1} / ${questions.length}`}</div>
          <div id="score">Score: {score}</div>
          {currentIndex === questions.length - 1 && <div>Your final score is {score} out of {questions.length}</div>}
        </>
      )}
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <QuizApp/>
  </React.StrictMode>
);
