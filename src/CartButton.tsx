import React from "react";

const CartButton = ( { count, handleCartClick } ) => {
  
  return (
    <button onClick={(e) => handleCartClick(e)}>
      <div className="flex flex-col items-center gap-0 bg-green-500 hover:bg-green-600 text-white px-7 py-4 rounded-full">
        <span className="text-sm">{count}</span>
        <span>
          <img
            src="/src/assets/shopping-cart.svg"
            alt="cart"
            width={40}
            height={40}
            className="text-white"
          />
        </span>
      </div>
    </button>
  );
};

export default CartButton;
