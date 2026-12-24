import {
  addDoc,
  collection,
  doc,
  increment,
  Timestamp,
  updateDoc,
} from "firebase/firestore";
import { db } from "../Firebase/config";

export const STATUSES = ["Placed", "Picked", "Packed", "Shipped", "Delivered"];

// Short order number for people, made from the long database id
export const orderNumber = (id) => `#${id.slice(0, 6).toUpperCase()}`;

export const orderTime = (order) => order.CreateAt?.toDate?.() || null;

// "24 December 2026", or with the time "24 December 2026, 4:12 pm"
export const orderDate = (order, withTime) => {
  const date = orderTime(order);
  if (!date) return [order.orderDate, withTime && order.orderTime].filter(Boolean).join(", ");
  return date.toLocaleString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    ...(withTime && { hour: "numeric", minute: "2-digit" }),
  });
};

export const paymentLabel = (order) =>
  order.paymentMethod === "COD" ? "Cash on delivery" : "Card, paid with Stripe";

export const cartTotal = (items) =>
  items.reduce((sum, item) => sum + item.price * item.cartQuantity, 0);

export const cartCount = (items) =>
  items.reduce((sum, item) => sum + item.cartQuantity, 0);

// Saves the order and waits until it is really saved. Then lowers the stock.
// Returns the order id.
export const placeOrder = async ({
  user,
  cartItems,
  shippingAddress,
  billingAddress,
  paymentMethod,
}) => {
  const now = new Date();
  const saved = await addDoc(collection(db, "orders"), {
    userId: user.userId,
    userEmail: user.userEmail,
    orderDate: now.toLocaleDateString(),
    orderTime: now.toLocaleTimeString(),
    orderAmount: cartTotal(cartItems),
    orderStatus: "Placed",
    paymentMethod,
    cartItems,
    shippingAddress,
    billingAddress,
    CreateAt: Timestamp.now(),
  });

  // The order is safe at this point, so a stock problem must not stop it
  const results = await Promise.allSettled(
    cartItems.map((item) =>
      updateDoc(doc(db, "products", item.id), {
        inStock: increment(-item.cartQuantity),
        EditedAt: Timestamp.now(),
      })
    )
  );
  results.forEach((r) => {
    if (r.status === "rejected") console.error("Stock not updated:", r.reason);
  });

  return saved.id;
};
