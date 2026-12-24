import { createReducer } from "@reduxjs/toolkit";

export const checkoutReducer = createReducer(
  { shippingAddress: null, billingAddress: null, paymentMethod: "" },
  (builder) => {
    // payload: { shippingAddress, billingAddress, paymentMethod }
    builder.addCase("SAVE_CHECKOUT", (state, action) => action.payload);
  }
);
