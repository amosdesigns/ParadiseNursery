import React, { useState, useEffect } from "react";
import CartItem from "./CartItem";

import NarBar from "./NarBar";
import plantsArray from "./data/plantsArray";
type Plant = {
  cost: string;
  name: string;
  description: string;
  image: string
}
// Assuming you have a plantsArray.js file with plant data
function ProductList({ onHomeClick }) {
  const [showCart, setShowCart] = useState(false);
  const [showPlants, setShowPlants] = useState(false); // State to control the visibility of the About Us page


  const handleHomeClick = (e) => {
    e.preventDefault();
    onHomeClick();
  };

  const handleCartClick = (e) => {
    e.preventDefault();
    setShowCart(true); // Set showCart to true when cart icon is clicked
  };
  const handlePlantsClick = (e) => {
    e.preventDefault();
    setShowPlants(true); // Set showAboutUs to true when "About Us" link is clicked
    setShowCart(false); // Hide the cart when navigating to About Us
  };

  const handleContinueShopping = (e) => {
    e.preventDefault();
    setShowCart(false);
  };
  const plants: Array<Plant> = plantsArray?.plants;
console.table(plants);
  return (
    <div className="relative min-h-screen bg-green-100">
      <NarBar handleCartClick={handleCartClick} count={1234} />
      {!showCart ? (
        <div className="pt-80">
          <div className="product-grid">
            xxxxx
            {/* {plants.map( ( { name, image, description, cost, id } ) => {
              return (
                <div key={id} className="product-card">
                  <img src={image} alt={name} />
                  <h3>{name}</h3>
                  <p>{description}</p>
                  <p>${cost}</p>
                  <button>Add to Cart</button>
                </div>
              )
            })} */}
          </div>
        </div>
      ) : (
        <CartItem onContinueShopping={handleContinueShopping} />
      )}
    </div>
  );
}

export default ProductList;
