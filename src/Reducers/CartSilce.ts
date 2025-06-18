import { createSlice } from "@reduxjs/toolkit";

export const cartSlice = createSlice({
  name: "cart",
  initialState: [],
  reducers: {
    incrementQuantity: (state, action) => {
      const { payload: index } = action;
      state[index].quantity++;
    },

    decrementQuantity: (state, action) => {
      const { payload: index } = action;
      if (state[index] && state[index].quantity > 0) {
        state[index].quantity--;
      }
    },
  }
});

export const { decrementQuantity, incrementQuantity } = cartSlice.actions;
export default cartSlice.reducer;
