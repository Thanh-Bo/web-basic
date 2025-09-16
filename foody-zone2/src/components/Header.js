import '../styles/Header.css';
import React from 'react';

const Header = ({setSelectedCategory, selectedCategory}) => {
    const categories = ['All', 'Breakfast', 'Lunch', 'Dinner'];
    const handleCategoryClick = (category) => {
        setSelectedCategory(category);
    };
    return (
        <nav className="header">
            <h1>
                F<span style={{ color: "#e33" }}>oo</span>dy{" "}
                <span style={{ color: "#e33" }}>Z</span>one
            </h1>
            <div className='category'>
                {categories.map((category) =>(
                    <button 
                        key = {category}
                        onClick={() => handleCategoryClick(category)}
                        >
                            {category}
                        </button>
                ))}
            </div>
            <div className="search-container">
                <span className="search-icon">
                    <i className="fas fa-search"></i>
                </span>
                <input type="text" placeholder="Search Food..." className="search-input" />
            </div>
        </nav>
    );
};
export default Header;