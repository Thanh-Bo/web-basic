import React , {useState} from 'react';
import ReactDOM from 'react-dom/client';

import './App.css'


const QuoteGenerator = () => {
  const quotes = [
    "The only way to do great work is to love what you do. - Steve Jobs",
    "Success is not the key to happiness. Happiness is the key to success. - Albert Schweitzer",
    "Believe you can and you're halfway there. - Theodore Roosevelt",
    "Don't watch the clock; do what it does. Keep going. - Sam Levenson",
    "The future depends on what you do today. - Mahatma Gandhi",
  ];
const [currentIndex , setCurrentIndex] = useState(0);
const generateQuote = () => {
  setCurrentIndex((currentIndex) => (currentIndex + 1) % quotes.length );
};
const keyFunction = (event) =>{
  if (event.key === "Enter"){
    generateQuote();
  }
  };



  return (
    <div className='Container'>
      <h1 className='h1'>Quote Generate</h1>
      <p className='quote' >{quotes[currentIndex]}</p>
      <button onClick={generateQuote} id = 'generate'>Generate</button>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <QuoteGenerator />
  </React.StrictMode>
);

