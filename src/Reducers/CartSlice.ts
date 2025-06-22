import { createSlice } from '@reduxjs/toolkit';


export const CartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [], // Initialize items as an empty array
  },
  reducers: {
    addItem: (state, action) => {
      const { payload: index } = action;
      // add payload to items array
      // Assuming index is the item ID or some identifier
      state.items.push(index); 
     
    },
    removeItem: (state, action) => {
    },
    updateQuantity: (state, action) => {
    },
  },
});

export const { addItem, removeItem, updateQuantity } = CartSlice.actions;

export default CartSlice.reducer;
