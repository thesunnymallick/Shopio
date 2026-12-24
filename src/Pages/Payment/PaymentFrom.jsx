import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  LinkAuthenticationElement,
  PaymentElement,
  useElements,
  useStripe,
} from "@stripe/react-stripe-js";
import Button from "../../Components/ui/Button";
import { formatPrice } from "../../utils/formatPrice";
import { cartTotal, placeOrder } from "../../utils/orders";
import { SHOP } from "../../utils/shopInfo";

function PaymentFrom({ items }) {
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth);
  const checkout = useSelector((state) => state.checkout);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [paid, setPaid] = useState(false);

  const saveOrder = async () => {
    try {
      const orderId = await placeOrder({ user, cartItems: items, ...checkout });
      navigate("/order-success", { replace: true, state: { orderId } });
      dispatch({ type: "CLEAR_CART" });
    } catch {
      setError(
        `Your payment went through, but the order was not saved. Press "Save my order" to try again. You will not pay twice. If it does not work, write to ${SHOP.email}.`
      );
      setBusy(false);
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return; // Stripe is still loading
    setError("");
    setBusy(true);

    if (!paid) {
      const result = await stripe.confirmPayment({
        elements,
        redirect: "if_required",
      });
      if (result.error || result.paymentIntent.status !== "succeeded") {
        setError(
          result.error?.message || "The payment did not finish. Please try again."
        );
        setBusy(false);
        return;
      }
      setPaid(true);
    }
    await saveOrder();
  };

  return (
    <form onSubmit={onSubmit}>
      <LinkAuthenticationElement />
      <div className="mt-4">
        <PaymentElement options={{ layout: "tabs" }} />
      </div>
      <div role="alert">
        {error && (
          <p className="mt-6 rounded-lg border-[1.5px] border-sale px-4 py-3 text-sm text-sale">
            {error}
          </p>
        )}
      </div>
      <Button
        type="submit"
        className="mt-6 w-full"
        disabled={busy || !stripe || !elements}
      >
        {busy
          ? "Please wait…"
          : paid
          ? "Save my order"
          : `Pay ${formatPrice(cartTotal(items))}`}
      </Button>
    </form>
  );
}

export default PaymentFrom;
