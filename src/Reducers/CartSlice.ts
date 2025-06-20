import { createSlice } from '@reduxjs/toolkit';

export const CartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [], // Initialize items as an empty array
  },
  reducers: {
    addItem: (state, action) => {
      const item = action.payload; // Get the item from the action payload
      const existingItem = state.items.find((i) => i.id === item.id); // Check if the item already exists in the cart

      if (existingItem) {
        // If the item already exists, update its quantity
        existingItem.quantity += item.quantity;
      } else {
        // If the item does not exist, add it to the cart
        state.items.push({ ...item, quantity: item.quantity || 1 });
      }
      // Optionally, you can also handle cases where the item quantity is not provided
    },
    removeItem: (state, action) => {
    },
    updateQuantity: (state, action) => {
    },
  },
});

export const { addItem, removeItem, updateQuantity } = CartSlice.actions;

export default CartSlice.reducer;
