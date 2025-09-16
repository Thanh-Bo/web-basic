import React from 'react';
import '../styles/Navbar.css'
function Navbar(){
    return (
        <nav className='navbar'>
            <img src = '/fix.jpg' className='logo' alt ='logo'/>
            <ul className='navlink'>
                <li>Home</li>
                <li>About</li>
                <li>Contact</li>
            </ul>
            <button className='login'>Login</button>
        </nav>
    )
}
export default Navbar;