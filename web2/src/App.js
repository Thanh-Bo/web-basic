// src/App.js
import React from 'react';
import Navbar from './components/Navbar';
import ContactForm from './components/ContactForm';
import './styles/App.css';

function App() {
  return (
    <div className="App">
      <Navbar />
      <main>
        <ContactForm />
      </main>
    </div>
  );
}

export default App;
