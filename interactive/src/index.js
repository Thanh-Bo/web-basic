import React , {useEffect, useState} from 'react';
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
  
function QuizApp(){
    const [currentIndex, setCurrentIndex] = useState(0);
    const [score, setScore] = useState(0);
    const [timeLeft, setTimeLeft] = useState(60);
    const [showQuiz, setShowQuiz] = useState(false);
    const [selectedAnswer, setSelectedAnswer] = useState('');
    const [isAnswered, setIsAnswered] = useState(false);
    useEffect(() => {
        if(showQuiz && timeLeft > 0){
            const timer = setInterval(() => {
                setTimeLeft((timer) => timer - 1);
            }, 1000);
            return () => clearInterval(timer);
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
        setCurrentIndex((setCurrentIndex) => setCurrentIndex + 1);
        setSelectedAnswer('');
        setTimeLeft(60);
        setIsAnswered(false);
    };
    const selectAnswer = (index) => {
        if (!isAnswered){ // make sure just click 1 time
            setSelectedAnswer(index); // to show wrong answer
            setIsAnswered(true);
            if (index === questions[currentIndex].answer){
                setScore ((setScore) => setScore + 1);
            }
        }
    };
    const endQuiz = () => {
        setShowQuiz(false);
    };

    return (
        <div id = 'quiz-container'>
            {!showQuiz ? (
                <>
                    <h1>Welcome to the Quiz</h1>
                    <button id = 'start-btn' onClick={startQuiz}>Start Quiz</button>
                </>
            ) : (
                <>
                    <h2>{questions[currentIndex].question}</h2>
                    <ul id = 'choices'>
                        {questions[currentIndex].choices.map((choice, i) => (
                            <li
                                className={
                                    isAnswered
                                        ? i === questions[currentIndex].answer
                                            ? 'correct'
                                            : selectedAnswer === i 
                                                ?'incorrect'
                                                : ''
                                        : ''
                                }
                                onClick={() => selectAnswer(i)}
                                >
                                {choice}
                            </li>
                        ))}
                    </ul>
                    {isAnswered &&
                      (
                        <button id = 'next-btn' onClick={loadNextQuestion} disabled= {currentIndex >= questions.length - 1}>
                            Next
                        </button>
                    )}
                    <div id = 'timer'>Time Left : {timeLeft}</div>
                    <div id = 'progress'>{`${currentIndex + 1} / ${questions.length}`}</div>
                    <div id = 'score'>Score : {score}</div>
                    {currentIndex === questions.length - 1 && (
                        <>
                            <div>Your final score is {score} out of {questions.length}</div>
                            <button onClick={startQuiz} id = 'restart-btn'>Restart Quiz</button>
                        </>
                    )}
                </>
            )
        }
        </div>

    );


}
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <React.StrictMode>
        <QuizApp/>
    </React.StrictMode>
)

