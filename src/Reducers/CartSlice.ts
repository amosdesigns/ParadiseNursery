import { createSlice } from '@reduxjs/toolkit';
import { type Plant } from '../data/plantsArray';

interface CartState {
  items: Plant[];
}

const initialState: CartState = {
  items: [],
};

export const CartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    // Removed totalNumItems and totalCost from reducers. Use selectors instead.
    addItem: (state, action) => {
      const { payload: item }: { payload: Plant } = action;
      //duplicate check
      const existingItem = state.items.find((cartItem: Plant) => cartItem.id === item.id);
      if (existingItem) {
        existingItem.quantity += item.quantity;
      } else {
        state.items.push(item);
      }
    },
    removeItemFromCart: (state, action) => {
      const itemId = action.payload;
      state.items = state.items.filter((cartItem: Plant) => cartItem.id !== itemId);
    },
    increaseQuantity: (state, action) => {
      const item = action.payload;
      const existingItem = state.items.find((cartItem: Plant) => cartItem.id === item);
      if (existingItem) {
          existingItem.quantity += 1;
      }
    },
    decreaseQuantity: (state, action) => {
      const item = action.payload;
      const existingItem = state.items.find((cartItem: Plant) => cartItem.id === item);
      if (existingItem && existingItem.quantity > 1) {
          existingItem.quantity -= 1;
      } else if (existingItem && existingItem.quantity === 1) {
          state.items = state.items.filter((cartItem: Plant) => cartItem.id !== item);
      }
    },
  }
});


export const { addItem, removeItemFromCart, increaseQuantity, decreaseQuantity } = CartSlice.actions;

export default CartSlice.reducer;
