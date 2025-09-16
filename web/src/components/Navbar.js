import React from 'react';
import './Navbar.css';

function Navbar() {
  return (
    <header className="navbar">
      <img src="/Nike-Logo.png" alt="Nike Logo" className="logo" />
      <nav>
        <a href="#">Menu</a>
        <a href="#">Location</a>
        <a href="#">About</a>
        <a href="#">Contact</a>
      </nav>
      <button className="login-button">Login</button>
    </header>
  );
}

export default Navbar;
