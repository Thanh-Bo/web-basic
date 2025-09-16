import React from "react";
import '../styles/Foodcard.css';
const Foodcard = ({title, description , price , image} ) => {
    return (
        <div className="food-card">
            <img src = {image} alt = {title} className="food-image"/>
            <div className="food-text">
                <h3 className="food-title">{title}</h3>
                <p className="food-description">{description}</p>
                <div className="food-price">${price}</div>
            </div>                                                                  
        </div>
    );
};
export default Foodcard;