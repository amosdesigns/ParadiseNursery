// store.js
import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './Reducers/CartSlice';


export default configureStore({
  reducer: {
    cart: cartReducer
  },
});
