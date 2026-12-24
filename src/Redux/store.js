import { configureStore } from "@reduxjs/toolkit";
import { authReducer } from "./Reducer/authReducer";
import { cartReducer } from "./Reducer/CartReducer";
import { checkoutReducer } from "./Reducer/checkoutReducer";
import { productsReducer } from "./Reducer/productsReducer";

const store = configureStore({
  reducer: {
    auth: authReducer,
    products: productsReducer,
    cart: cartReducer,
    checkout: checkoutReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export default store;
