// store.js
import { configureStore } from '@reduxjs/toolkit';
import productsReducer from './Reducers/ProductsReducers';
import cartReducer from './Reducers/CartSilce';


export default configureStore({
  reducer: {
    products: productsReducer,
    cart: cartReducer
  },
});
