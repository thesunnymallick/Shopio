import { createReducer } from "@reduxjs/toolkit";

export const productsReducer = createReducer(
  { products: [], isLoaded: false },
  (builder) => {
    builder
      .addCase("STORE_PRODUCTS", (state, action) => {
        state.products = action.payload;
        state.isLoaded = true;
      })
      .addCase("PRODUCTS_FAILED", (state) => {
        state.isLoaded = true;
      });
  }
);
