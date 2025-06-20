import React from "react";
import { useSelector, useDispatch } from "react-redux";



const CartItem = ({ onContinueShopping }) => {
  const cart = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  // Calculate total amount for all products in the cart
  const calculateTotalAmount = () => {};

  const handleContinueShopping = (e) => {};

  const handleIncrement = (item) => {};

  const handleDecrement = (item) => {};

  const handleRemove = (item) => {};

  // Calculate total cost based on quantity for an item
  const calculateTotalCost = (item) => {};

  return (
    <div className="cart-container">
      <h2 className="text-2xl font-bold mb-4 text-black pt-40">
        Total Cart Amount: ${calculateTotalAmount()}
      </h2>
      <div>
        {cart.map((item) => (
          <div className="cart-item" key={item.name}>
            <img className="cart-item-image" src={item.image} alt={item.name} />
            <div className="cart-item-details">
              <div className="cart-item-name">{item.name}</div>
              <div className="cart-item-cost">{item.cost}</div>
              <div className="cart-item-quantity">
                <button
                  className="cart-item-button cart-item-button-dec"
                  onClick={() => handleDecrement(item)}
                >
                  -
                </button>
                <span className="cart-item-quantity-value">
                  {item.quantity}
                </span>
                <button
                  className="cart-item-button cart-item-button-inc"
                  onClick={() => handleIncrement(item)}
                >
                  +
                </button>
              </div>
              <div className="cart-item-total">
                Total: ${calculateTotalCost(item)}
              </div>
              <button
                className="cart-item-delete"
                onClick={() => handleRemove(item)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-5 text-black"></div>
      <div className="continue_shopping_btn">
        <button
          className="bg-green-950 text-white p-4 rounded mt-4 hover:bg-green-700 transition-colors duration-300"
          onClick={(e) => handleContinueShopping(e)}
        >
          Continue Shopping
        </button>
        <br />
        <button className="get-started-button1bg-green-950 text-white p-4 rounded mt-4 hover:bg-green-700 transition-colors duration-300">
          Checkout
        </button>
      </div>
    </div>
  );
};

export default CartItem;
