import React, {useState} from 'react';
import ReactDOM from 'react-dom/client';
import './App.css';

const Data = [
  {
      question: "What is the capital of France?",
      options: ["Berlin", "Madrid", "Paris", "Lisbon"],
      answer: 2 // Index of the correct answer (0-based)
  },
  {
      question: "Which planet is known as the Red Planet?",
      options: ["Earth", "Mars", "Jupiter", "Saturn"],
      answer: 1
  },
  {
      question: "What is the largest ocean on Earth?",
      options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
      answer: 3
  },
  {
      question: "Who wrote 'Hamlet'?",
      options: ["Mark Twain", "Charles Dickens", "William Shakespeare", "J.K. Rowling"],
      answer: 2
  },
  {
      question: "What is the chemical symbol for water?",
      options: ["O2", "H2O", "CO2", "NaCl"],
      answer: 1
  }
];
const QuizApp = ({ data }) => {
    const [score, setScore] = useState(null);
    const [selectedAnswers, setSelectedAnswers] = useState({});
    const [feedback, setFeedback] = useState({});

    const handleOptionChange = (index, optionIndex) => {
        setSelectedAnswers({
            ...selectedAnswers,
            [index]: optionIndex
        });
        setFeedback({
            ...feedback,
            [index]: '' // Clear feedback on option change
        });
    };

   

    const displayScore = () => {
        let newScore = 0;
        const newFeedback = {};

        data.forEach((item, index) => {
            const userAnswer = selectedAnswers[index];
            if (userAnswer !== undefined) {
                if (userAnswer === item.answer) {
                    newScore++;
                    newFeedback[index] = "THERE YOU ARE, MY BOY!";
                } else {
                    newFeedback[index] = (
                        <>
                            <b>Not today, my boy!</b>
                            <br />
                            
                        </>
                    );
                }
            } else {
                newFeedback[index] = (
                    <>
                        <b>You forgot to click the checkbox, my boy!</b>
                        <br />
                       
                    </>
                );
            }
        });

        setScore(newScore);
        setFeedback(newFeedback);
    };

    return (
        <div className="quiz-container">
            <h1>Quiz App</h1>
            {data.map((item, index) => (
                <div key={index}>
                    <h3>{index + 1}. {item.question}</h3>
                    <section id='options'>
                        {item.options.map((option, i) => (
                            <div key={i}>
                                <input
                                    type='radio'
                                    name={`a${index}`}
                                    value={i}
                                    checked={selectedAnswers[index] === i}
                                    onChange={() => handleOptionChange(index, i)}
                                />
                                <label>{option}</label>
                            </div>
                        ))}
                    </section>
                    <div style={{ color: feedback[index] && feedback[index].props ? 'red' : 'green' }}>
                        {feedback[index]}
                    </div>
                </div>
            ))}
            <button onClick={displayScore} className="btn">Submit</button>
            {score !== null && (
                <div id="score" className="score">
                    {`${score} out of ${data.length}`}
                </div>
            )}
        </div>
    );
};



const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <QuizApp data={Data}/>
  </React.StrictMode>
);
