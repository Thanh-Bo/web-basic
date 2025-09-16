import React, { useState } from 'react';
import Header from './components/Header';
import Foodcard from './components/FoodCard/FoodCard';
import './App.css'
const menuItems = [
    {
        title: 'Boiled Eggs',
        description: 'A healthy start with protein-packed boiled eggs, perfect for breakfast or as a quick snack.',
        price: '10.00',
        image: '/images/egg.png',
        category: 'Breakfast' // Category added
    },
    {
        title: 'Ramen',
        description: 'Delicious Japanese-style ramen noodles with fresh vegetables, a savory broth, and tender meat slices.',
        price: '25.00',
        image: '/images/ramen.png',
        category: 'Lunch' // Category added
    },
    {
        title: 'Grilled Chicken',
        description: 'Juicy, perfectly grilled chicken served with a side of flavorful dipping sauces and vegetables.',
        price: '45.00',
        image: '/images/chicken.png',
        category: 'Dinner' // Category added
    },
    {
        title: 'Cake',
        description: 'A delightful slice of creamy cake topped with fresh berries and a hint of sweetness.',
        price: '18.00',
        image: '/images/cake.png',
        category: 'Dessert' // Category added
    },
    {
        title: 'Burger',
        description: 'A classic burger with a juicy beef patty, fresh lettuce, tomato, cheese, and a tangy sauce.',
        price: '23.00',
        image: '/images/burger.png',
        category: 'Lunch' // Category added
    },
    {
        title: 'Pancake',
        description: 'Fluffy pancakes stacked high and drizzled with maple syrup, a breakfast favorite.',
        price: '25.00',
        image: '/images/pancake.png',
        category: 'Breakfast' // Category added
    }
];
const App = () => {
    const [selectedCategory, setSelectedCategory] = useState('All');

    // Filter food items based on the selected category
    const filteredItems = selectedCategory === 'All'
        ? menuItems
        : menuItems.filter(item => item.category === selectedCategory);

    return (
        <div className="App">
            {/* Pass the setSelectedCategory function to Header */}
            <Header setSelectedCategory={setSelectedCategory} selectedCategory={selectedCategory} />
            <div className="food-container">
                {filteredItems.map((item, index) => (
                    <Foodcard key={index} {...item} />
                ))}
            </div>
        </div>
    );
};

export default App;