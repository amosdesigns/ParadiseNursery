import React from "react";
import { useSelector, useDispatch } from "react-redux";
import type { Plant } from "./data/plantsArray.ts";
// Import the Redux action to remove an item from the cart
import {
  removeItemFromCart,
  increaseQuantity,
  decreaseQuantity,
} from "./Reducers/CartSlice.ts";
interface RootState {
  cart: {
    items: Plant[];
  };
}
interface CartItemProps {
  onContinueShopping: ( e: React.MouseEvent<HTMLAnchorElement> ) => void;
  totalNumItems: number;
}
const CartItem = ({ onContinueShopping , totalNumItems}: CartItemProps) => {
  const products: Plant[] = useSelector((state: RootState) => state.cart.items);
  const dispatch = useDispatch();

  const calculateTotalAmount = () => {
    return products.reduce((total: number, product: Plant) => {
      return total + (product.cost || 0) * (product.quantity || 1);
    }, 0);
  };

  const handleContinueShopping = ( e: React.MouseEvent<HTMLAnchorElement> ) => {
    e.preventDefault();
    onContinueShopping(e);
  };

  const handleIncrement = (
    e: React.MouseEvent<HTMLButtonElement>,
    productId: string
  ) => {
    e.preventDefault();
    dispatch(increaseQuantity(productId));
  };

  const handleDecrement = (
    e: React.MouseEvent<HTMLButtonElement>,
    productId: string
  ) => {
    e.preventDefault();
    dispatch(decreaseQuantity(productId));
  };

  const handleRemove = (itemId: string) => {
    dispatch(removeItemFromCart(itemId));
  };


  function handleCheckout(event: React.MouseEvent<HTMLButtonElement, MouseEvent>): void {
    event.preventDefault();
    alert("Proceeding to checkout! - coming soon.");
  }

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:px-0">
        <h1 className="text-center text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
          Shopping Cart
        </h1>

        <form className="mt-12">
          <section aria-labelledby="cart-heading">
            <h2 id="cart-heading" className="sr-only">
              Items in your shopping cart
            </h2>

            <ul
              role="list"
              className="divide-y divide-gray-200 border-t border-b border-gray-200"
            >
              {products.map((product) => (
                <li key={product.id} className="flex py-6">
                  <div className="shrink-0">
                    <img
                      alt={product.name}
                      src={product.image}
                      className="size-24 rounded-md object-cover sm:size-32"
                    />
                  </div>

                  <div className="ml-4 flex flex-1 flex-col sm:ml-6">
                    <div>
                      <div className="flex justify-between">
                        <h4 className="text-sm">{product.name}</h4>
                        <p className="ml-4 text-sm font-medium text-gray-900">
                          <span className="text-gray-500">Quantity:</span>{" "}
                          {product.quantity}{" "}
                          {product.quantity > 1 ? "items" : "item"}
                          <button
                            onClick={(e) => handleDecrement(e, product.id)}
                            className="text-gray-500 hover:text-gray-700 p-2 border-green-500 border m-2"
                          >
                            -
                          </button>
                          <button
                            onClick={(e) => handleIncrement(e, product.id)}
                            className="text-gray-500 hover:text-gray-700 p-2 border-green-500 border"
                          >
                            +
                          </button>
                        </p>
                        <p className="ml-4 text-2xl font-extrabold text-green-900">
                          ${product.cost}
                        </p>
                      </div>
                      <p className="text-sm font-medium text-gray-900">
                        {product.description}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-1 items-end justify-between">
                      <div className="ml-4">
                        <button
                          onClick={() => handleRemove(product.id)}
                          type="button"
                          className="text-sm font-medium text-red-500 hover:text-red-800 hover:border hover:border-red-900 p-2 rounded-md"
                        >
                          <span>Remove Item</span>
                        </button>
                      </div>
                      <div className="ml-4">
                        <button
                          type="button"
                          className="text-sm font-medium text-gray-700 hover:text-gray-800"
                        >
                          <span>Move to Wishlist</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          {/* Order summary */}
          <section aria-labelledby="summary-heading" className="mt-10">
            <h2 id="summary-heading" className="sr-only">
              Order summary
            </h2>

            <div>
              <dl className="space-y-4">
                <div className="flex items-center justify-between">
                  <dt className="text-base font-medium text-gray-900">
                    {totalNumItems > 1
                      ? " (" + totalNumItems + " items)"
                      : ""}
                  </dt>
                  <dd className="ml-4 text-base font-medium text-gray-900">
                    <span className="text-gray-500">Total:</span> $
                    {calculateTotalAmount().toFixed(2)}
                  </dd>
                </div>
              </dl>
              <p className="mt-1 text-sm text-gray-500">
                Shipping and taxes will be calculated at checkout.
              </p>
            </div>

            <div className="mt-10">
              <button
                onClick={handleCheckout}
                type="submit"
                className="w-full rounded-md border border-transparent bg-indigo-600 px-4 py-3 text-base font-medium text-white shadow-xs hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-gray-50 focus:outline-hidden"
              >
                Checkout
              </button>
            </div>

            <div className="mt-6 text-center text-sm">
              <p>
                or{" "}
                <a
                  href="#"
                  className="font-medium text-indigo-600 hover:text-indigo-500"
                  onClick={(e)=>handleContinueShopping(e)}
                  aria-label="Continue Shopping">
                  Continue Shopping
                  <span aria-hidden="true"> &rarr;</span>
                </a>
              </p>
            </div>
          </section>
        </form>
      </div>
    </div>
  );
};

export default CartItem;
