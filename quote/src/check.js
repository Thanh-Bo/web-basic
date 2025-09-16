import React, { useState } from 'react';

const QuoteGenerator = () => {
  const quotes = [
    "The only way to do great work is to love what you do. - Steve Jobs",
    "Success is not the key to happiness. Happiness is the key to success. - Albert Schweitzer",
    "Believe you can and you're halfway there. - Theodore Roosevelt",
    "Don't watch the clock; do what it does. Keep going. - Sam Levenson",
    "The future depends on what you do today. - Mahatma Gandhi",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const generateQuote = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % quotes.length);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === 'k') {
      generateQuote();
    }
  };

  React.useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="check">
      <h1>Quotes Generator</h1>
      <p>{quotes[currentIndex]}</p>
      <button onClick={generateQuote}>Generate New Quote</button>
    </div>
  );
};

export default QuoteGenerator;
