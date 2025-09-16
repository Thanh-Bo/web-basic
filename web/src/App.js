import React from 'react';
import Navbar from './components/Navbar';
import './App.css';

function App() {
  return (
    <div className="container">
      <Navbar />
      <main className="main-content">
        <div className="text-section">
          <h1>Your Feet Deserve The Best</h1>
          <p>Your feet deserve the best and we're here to help you with our shoes. Your feet deserve the best and we're here to help you with our shoes.</p>
          <div className="button-group">
            <button className="shop-now">Shop Now</button>
            <button className="category">Category</button>
          </div>
          <div className="available-on">
            <span>Also Available On</span>
            <img src="/sb.png" alt="Flipkart" />
            <img src="/amazon-logo.png" alt="Amazon" />
          </div>
        </div>
        <div className="image-section">
          <img src="/shoespng.parspng.com_.png" alt="Nike Shoe" className="shoe-image" />
        </div>
      </main>
    </div>
  );
}

export default App;
