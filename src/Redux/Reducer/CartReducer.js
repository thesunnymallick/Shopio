import { createReducer } from "@reduxjs/toolkit";
import { toast } from "../../utils/toast";

const readCart = () => {
  try {
    return JSON.parse(localStorage.getItem("cartItems")) || [];
  } catch {
    return [];
  }
};

const save = (state) =>
  localStorage.setItem("cartItems", JSON.stringify(state.cartItems));

export const cartReducer = createReducer(
  { cartItems: readCart(), perviousUrl: "" },
  (builder) => {
    builder
      // payload: product, quantity: how many (1 when left out)
      .addCase("ADD_TO_CART", (state, action) => {
        const product = action.payload;
        const found = state.cartItems.find((item) => item.id === product.id);
        const before = found ? found.cartQuantity : 0;
        const wanted = before + (action.quantity || 1);
        const cartQuantity = Math.min(wanted, product.inStock);

        if (cartQuantity <= before) {
          toast.info(`We only have ${product.inStock} of ${product.name}`);
          return;
        }
        if (found) Object.assign(found, product, { cartQuantity });
        else state.cartItems.push({ ...product, cartQuantity });

        toast.success(
          cartQuantity < wanted
            ? `Only ${product.inStock} left, so your cart has ${cartQuantity}`
            : "Added to cart",
          { product }
        );
        save(state);
      })
      // payload: { id, quantity }
      .addCase("SET_QUANTITY", (state, action) => {
        const { id, quantity } = action.payload;
        const item = state.cartItems.find((i) => i.id === id);
        if (item) item.cartQuantity = Math.max(1, quantity);
        save(state);
      })
      .addCase("REMOVE_FROM_CART", (state, action) => {
        state.cartItems = state.cartItems.filter(
          (item) => item.id !== action.payload.id
        );
        save(state);
      })
      // Keep price, name and stock in the cart the same as in the shop
      .addCase("STORE_PRODUCTS", (state, action) => {
        state.cartItems = state.cartItems.flatMap((item) => {
          const product = action.payload.find((p) => p.id === item.id);
          if (!product) return [];
          const most = Math.max(1, product.inStock);
          return { ...product, cartQuantity: Math.min(item.cartQuantity, most) };
        });
        save(state);
      })
      .addCase("CLEAR_CART", (state) => {
        state.cartItems = [];
        save(state);
      })
      .addCase("SAVE_PERVIOUS_URL", (state, action) => {
        state.perviousUrl = action.payload;
      });
  }
);
