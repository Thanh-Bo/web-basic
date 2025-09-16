import React from 'react';
import ReactDOM from 'react-dom/client';
import './App.css';

function App(){
    return (
        <div className='container'>
            <header className='navbar'>
                <img src= 'Nike-Logo.png' alt = 'Nike Logo' className='logo'/>
                <nav>
                    <a >Menu</a>
                    <a >Location</a>
                    <a >About</a>
                    <a >Contact</a>
                </nav>
                <button className='login'>Login</button>
            </header>
            <main className='main'>
                <div className='text-main'>
                    <div className='text'>
                        <h1>Your Feet Deserve The Best</h1>
                        <p>Your feet deserve the best and we're here to help you with our shoes. 
                            Your feet deserve the best and we're here to help you with our shoes.</p>
                    </div>
                    <div className='button-group'>
                        <button className='shop'>Shop Now</button>
                        <button className='category'>Category</button>
                    </div>
                    <p className='available'>Also Available On</p>
                    <div className='social-media'>
                        <img src="/sb.png" alt="Flipkart" />
                        <img src="/amazon-logo.png" alt="Amazon" />
                    </div>
                </div>
                <div className='shoes'>
                    <img src="/shoespng.parspng.com_.png" alt="Nike Shoe" className="shoe-image" />
                </div>
            </main>
        </div>
     
    );
}
export default App;