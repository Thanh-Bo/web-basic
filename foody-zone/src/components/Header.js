import React from 'react';


const Header = ({ setSelectedCategory, selectedCategory }) => {
    const categories = ['All', 'Breakfast', 'Lunch', 'Dinner', 'Dessert'];

    const handleCategoryClick = (category) => {
        setSelectedCategory(category); // Update selected category in App component
    };

    return (
        <header className="header">
            <h1>
                F<span style={{ color: "#e33" }}>oo</span>dy{" "}
                <span style={{ color: "#e33" }}>Z</span>one
            </h1>
            <div className="filter-buttons">
                {categories.map((category) => (
                    <button
                        key={category}
                        className={`category-button ${selectedCategory === category ? 'active' : ''}`}
                        onClick={() => handleCategoryClick(category)}
                    >
                        {category}
                    </button>
                ))}
            </div>
            <input type="text" placeholder="Search Food..." className="search-bar" />
        </header>
    );
};

export default Header;
