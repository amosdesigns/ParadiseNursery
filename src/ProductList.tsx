import React, { useState, useEffect, use } from "react";
import CartItem from "./CartItem";
import plantsArray, {
  categories,
  plants,
  type PlantsArray,
  type Plant,
} from "./data/plantsArray";
import NarBar from "./NarBar";
import CardProduct from "./Components/CardProduct";
import { useSelector, useDispatch } from "react-redux";
import { addItem } from "./Reducers/CartSlice.ts";

// Import the Redux action to add an item to the cart
// const cartItems = useSelector((state) => state.cart);

interface ProductListProps {
  onHomeClick: (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => void;
  plantsArray: Plant[];
}

interface CardProductProps {
  key: number;
  name: string;
  image: string;
  description: string;
  stockLevel?: number;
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
  const dispatch = useDispatch();
  const [showCart, setShowCart] = useState(false);
  const [showPlants, setShowPlants] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(0);
  const cartItems = useSelector((state) => state.cart);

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

  const handleChangeCategory = (e) => {
    e.preventDefault();
    setSelectedCategory(e.target.value);
  };

  const handleAddToCart = (product: { name: any }) => {
    dispatch(addItem(product));
  };

  const itemsInCart = cartItems.items.length; // Get the number of items in the cart

  return (
    <div className="relative min-h-screen bg-green-100">
      <NarBar
        handleCartClick={handleCartClick}
        count={itemsInCart}
        categories={categories}
        selectedCategory={selectedCategory}
        handleChangeCategory={handleChangeCategory}
      />
      {!showCart ? (
        <div className="pt-40">
          <div className="flex flex-row gap-4">
            {plants[selectedCategory].map((plant) => {
              return (
                <CardProduct
                  key={plant.id}
                  name={plant.name}
                  image={plant.image}
                  description={plant.description}
                  cost={plant.cost}
                  index={plant.id}
                  handleAddToCart={handleAddToCart}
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
