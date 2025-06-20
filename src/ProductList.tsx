import React, { useState, useEffect, use } from "react";
import CartItem from "./CartItem";
import plantsArray from "./data/plantsArray";
import NarBar from "./NarBar";
import CardProduct from "./Components/CardProduct";
type Plant = {
  cost: string;
  name: string;
  description: string;
  image: string;
  id: string;
};

interface ProductListProps {
  onHomeClick: (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => void;
  plantsArray: Plant[];
}

interface CardProductProps {
  key: number;
  name: string;
  image: string;
  description: string;
  cost: string;
  index: number;
}

interface CartItemProps {
  onContinueShopping: (
    e: React.MouseEvent<HTMLAnchorElement, MouseEvent>
  ) => void;
}

// Assuming you have a plantsArray.js file with plant data
function ProductList({ onHomeClick }) {
  const [showCart, setShowCart] = useState(false);
  const [addedToCart, setAddedToCart] = useState({});
  const [showPlants, setShowPlants] = useState(false);
  const categories = Array.from(
    new Set(plantsArray.map((plant: { category: string }) => plant.category))
  );

  const [selectedCategory, setSelectedCategory] = useState(categories[0]);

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
  const handleChangeCategory = ( e ) => {
    e.preventDefault();
    setSelectedCategory( categories[e.target.value] );
  };

  useEffect(() => {
    const selected = categories.indexOf(selectedCategory);
    console.table( selected);
  }, [selectedCategory]);

  return (
    <div className="relative min-h-screen bg-green-100">
      <NarBar
        handleCartClick={handleCartClick}
        count={1234}
        categories={categories}
        selectedCategory={selectedCategory}
        handleChangeCategory={handleChangeCategory}
      />
      {!showCart ? (
        <div className="pt-40">
          <div className="flex flex-row gap-4">
            {plantsArray.map( ( plant: Plant ) => {
              const { name, image, description, cost, id } = plant?.plants;

              return (
                <CardProduct
                  key={id}
                  name={name}
                  image={image}
                  description={description}
                  cost={cost}
                  index={id}
                  handleAddToCart={handleCartClick}
                />
              );
            })}
          </div>
        </div>
      ) : (
        <CartItem onContinueShopping={handleContinueShopping} />
      )}
    </div>
  );
}

export default ProductList;
