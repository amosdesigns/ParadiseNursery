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

interface ProductListProps {
  onHomeClick: (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => void;
  plantsArray: Plant[];
}

interface RootState {
  cart: {
    items: Plant[];
  };
}
interface CardProductProps {
  key: number;
  name: string;
  image: string;
  description: string;
  stockLevel?: number;
  cost: string;
  index: number;
  handleAddToCart: (product: Plant) => void;
}

interface CartItemProps {
  onContinueShopping: (
    e: React.MouseEvent<HTMLAnchorElement, MouseEvent>
  ) => void;
  totalNumItems: () => number;
}

// Assuming you have a plantsArray.js file with plant data
function ProductList({ onHomeClick }: ProductListProps) {
  const dispatch = useDispatch();
  const [showCart, setShowCart] = useState(false);
  const [showPlants, setShowPlants] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(0);
  const cartItems = useSelector((state: RootState) => state.cart);

  const handleHomeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onHomeClick(e);
  };

  const handleCartClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setShowCart(!showCart); 
  };

  const handlePlantsClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setShowPlants(true); // Set showAboutUs to true when "About Us" link is clicked
    setShowCart(false); // Hide the cart when navigating to About Us
  };

  const handleContinueShopping = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setShowCart(false);
  };

  const handleChangeCategory = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setSelectedCategory(e.target.value);
  };

  const handleAddToCart = (product: { name: any }) => {
    dispatch(addItem(product));
  };

  const totalNumItems = (): number => {
    if (!cartItems?.items || cartItems.items.length === 0) {
      return 0;
    }
    return cartItems.items.reduce(
      (total: number, product: Plant) => {
        const quantity = typeof product.quantity === 'number' ? product.quantity : 1;
        return total + quantity;
      },
      0
    );
  };
console.log("Total number of items in cart:", totalNumItems());


  return (
    <div className="relative min-h-screen bg-green-100">
      <NarBar
        handleCartClick={handleCartClick}
        count={totalNumItems()}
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
        <CartItem
          onContinueShopping={handleContinueShopping}
          totalNumItems={totalNumItems()}
        />
      )}
    </div>
  );
}

export default ProductList;
