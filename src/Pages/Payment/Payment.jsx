import React, { useCallback, useEffect, useRef, useState } from "react";
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import Button from "../../Components/ui/Button";
import Loading from "../../Components/ui/Loading";
import OrderItems from "../../Components/ui/OrderItems";
import { cartTotal } from "../../utils/orders";
import CheckoutLayout from "../Checkout/CheckoutLayout";
import PaymentFrom from "./PaymentFrom";

const stripePromise = loadStripe(import.meta.env.REACT_APP_STRIPE_PK);
const API = "https://shopio-api.onrender.com/create-payment-intent";

const appearance = {
  theme: "stripe",
  variables: {
    colorPrimary: "#111111",
    colorText: "#111111",
    colorDanger: "#d30005",
    fontFamily: "Inter, system-ui, sans-serif",
    borderRadius: "8px",
  },
};

function PaymentPage() {
  const { userEmail } = useSelector((state) => state.auth);
  const { cartItems } = useSelector((state) => state.cart);
  // The order as it is now. The price must not change while someone is paying.
  const [items] = useState(cartItems);
  const [clientSecret, setClientSecret] = useState("");
  const [failed, setFailed] = useState(""); // why it could not start
  const started = useRef(false);

  const start = useCallback(async () => {
    const total = cartTotal(items);
    setFailed("");
    let reason = "The payment could not start";
    try {
      const res = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items,
          userEmail,
          cartTotalAmmount: total,
          description: `shop.io payment: Email: ${userEmail} Amount : ${total}`,
        }),
      });
      const data = await res.json();
      // 400: something in the cart is wrong, and the server says what
      if (res.status === 400 && data.error) reason = data.error;
      if (!res.ok || !data.clientSecret) throw new Error(reason);
      setClientSecret(data.clientSecret);
    } catch {
      setFailed(reason);
    }
  }, [items, userEmail]);

  useEffect(() => {
    if (started.current) return; // only one payment for each visit
    started.current = true;
    start();
  }, [start]);

  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-20">
      <div>
        <h1 className="mb-6 text-[28px] font-medium md:text-[32px]">Payment</h1>
        {clientSecret ? (
          <Elements options={{ clientSecret, appearance }} stripe={stripePromise}>
            <PaymentFrom items={items} />
          </Elements>
        ) : failed ? (
          <div role="alert" className="rounded-lg bg-cloud p-6">
            <p className="font-medium">{failed}</p>
            <p className="mt-1 mb-5 text-mute">
              You have not paid anything. Try again, or go back and choose cash
              on delivery.
            </p>
            <div className="flex flex-wrap gap-2">
              <Button onClick={start}>Try again</Button>
              <Button to="/shipping" variant="outline">
                Back to checkout
              </Button>
            </div>
          </div>
        ) : (
          <Loading
            text="Getting the payment ready. This can take up to a minute."
            className="min-h-60 rounded-lg bg-cloud"
          />
        )}
      </div>
      <aside>
        <h2 className="mb-5 text-xl font-medium">Your order</h2>
        <OrderItems items={items} />
      </aside>
    </div>
  );
}

function Payment() {
  const { shippingAddress } = useSelector((state) => state.checkout);

  return (
    <CheckoutLayout back="/shipping" backText="Back to checkout">
      {/* The address is lost when the page is refreshed */}
      {shippingAddress ? <PaymentPage /> : <Navigate to="/shipping" replace />}
    </CheckoutLayout>
  );
}

export default Payment;
