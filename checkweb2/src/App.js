import React from 'react';
import './App.css'
import Contact from './components/Contact';
import Navbar from './components/Navbar';
function App(){
    return (
        <div className='App'>
            <Navbar />
            <main>
                <Contact />
            </main>
        </div>
    );
}
export default App;