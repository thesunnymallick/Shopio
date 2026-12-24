require("dotenv").config();
const express = require("express");
const cors = require("cors");
const stripe = require("stripe")(process.env.STRIPE_PRIVATE_KEY);

const PRODUCTS =
  "https://firestore.googleapis.com/v1/projects/shopio-a790f/databases/(default)/documents/products/";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Welcome to shopio website");
});

// A problem the customer can solve, for example a product that is sold out
class CartError extends Error {}

// Firestore sends numbers as { integerValue: "5" } or { doubleValue: 5 }
const number = (field) =>
  Number(field?.integerValue ?? field?.doubleValue ?? field?.stringValue);

const lineTotal = async ({ id, cartQuantity } = {}) => {
  if (
    !/^[\w-]{1,128}$/.test(id) ||
    !Number.isInteger(cartQuantity) ||
    cartQuantity < 1
  ) {
    throw new CartError("The cart is not valid");
  }
  const response = await fetch(PRODUCTS + id);
  if (response.status === 404) {
    throw new CartError("A product is not in the shop any more");
  }
  if (!response.ok) throw new Error(`Firestore answered ${response.status}`);

  const { fields } = await response.json();
  const price = number(fields?.price);
  if (!(price > 0)) throw new Error(`Product ${id} has no price`);
  if (!(number(fields.inStock) >= cartQuantity)) {
    throw new CartError("A product is sold out");
  }
  return price * cartQuantity;
};

// The browser can send any price, so the total is made from the prices in the
// database.
const orderTotal = async (items) => {
  if (!Array.isArray(items) || items.length === 0 || items.length > 50) {
    throw new CartError("The cart is not valid");
  }
  const totals = await Promise.all(items.map(lineTotal));
  return totals.reduce((sum, total) => sum + total, 0);
};

app.post("/create-payment-intent", async (req, res) => {
  try {
    const { items, userEmail, cartTotalAmmount, description } = req.body;
    const total = await orderTotal(items);
    if (total !== cartTotalAmmount) {
      throw new CartError("A price has changed. Please check your cart");
    }

    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(total * 100), // in paise
      currency: "inr",
      automatic_payment_methods: { enabled: true },
      description,
      receipt_email: userEmail,
    });
    res.send({ clientSecret: paymentIntent.client_secret });
  } catch (error) {
    if (error instanceof CartError) {
      res.status(400).send({ error: error.message });
      return;
    }
    console.error(error);
    res.status(500).send({ error: "The payment could not start" });
  }
});

const PORT = process.env.PORT || 4242;
app.listen(PORT, () => console.log(`Node server listening on port ${PORT}`));
