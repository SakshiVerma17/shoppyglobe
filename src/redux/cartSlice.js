import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
  },

    // Reducer functions to update cart state
  reducers: {
    addToCart(state, action) {
      const product = action.payload;
      const existingItem = state.items.find(
        (item) => item.id === product.id
      );

      // check if product already exists in the cart ?
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({ ...product, quantity: 1 });
      }
    },
         // Remove product from cart
           removeFromCart(state, action) {

            // filter out the products from id
           state.items = state.items.filter(
           (item) => item.id !== action.payload
      );
    },
  },
});

// Export actions to be used in components
export const { addToCart, removeFromCart } = cartSlice.actions;

// Export reducer to be used in store
export default cartSlice.reducer;

export const selectCartTotal = (state) =>
  state.cart.items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
