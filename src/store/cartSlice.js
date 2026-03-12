import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cartItems: JSON.parse(localStorage.getItem("cartItem")) || [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;
      const existing = state.cartItems.find(item => item.id === product.id);

      if (existing) {
        existing.quantity += 1;   // quantity artdır
      } else {
        state.cartItems.push({ ...product, quantity: 1 }); // yeni məhsul
      }

      localStorage.setItem("cartItems", JSON.stringify(state.cartItems));
    },

    removeFromCart: (state, action) => {
      const productId = action.payload;
      const existing = state.cartItems.find(item => item.id === productId);

      if (existing && existing.quantity > 1) {
        existing.quantity -= 1; // quantity azaldır
      } else {
        state.cartItems = state.cartItems.filter(item => item.id !== productId);
      }

      localStorage.setItem("cartItem", JSON.stringify(state.cartItems));
    },

    clearItemFromCart: (state, action) => {
      state.cartItems = state.cartItems.filter(item => item.id !== action.payload);

      localStorage.setItem("cartItems", JSON.stringify(state.cartItems));
    },
    
  },
});

export const { addToCart, removeFromCart, clearItemFromCart } = cartSlice.actions;
export default cartSlice.reducer;