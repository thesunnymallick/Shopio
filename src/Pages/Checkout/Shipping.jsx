import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { CountryDropdown } from "react-country-region-selector";
import { FiCreditCard, FiTruck } from "react-icons/fi";
import { toast } from "../../utils/toast";
import Button from "../../Components/ui/Button";
import Field from "../../Components/ui/Field";
import Loading from "../../Components/ui/Loading";
import OrderItems from "../../Components/ui/OrderItems";
import { formatPrice } from "../../utils/formatPrice";
import { cartTotal, placeOrder } from "../../utils/orders";
import { STATES } from "../../utils/states";
import CheckoutLayout from "./CheckoutLayout";

const EMPTY = {
  name: "",
  line1: "",
  line2: "",
  city: "",
  state: "",
  pin_code: "",
  country: "IN",
  phone: "",
};

const PAYMENTS = [
  ["debitCard", "Card", "Pay safely with Stripe", FiCreditCard],
  ["COD", "Cash on delivery", "Pay when it arrives", FiTruck],
];

function CheckoutForm() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { cartItems } = useSelector((state) => state.cart);
  const user = useSelector((state) => state.auth);
  const saved = useSelector((state) => state.checkout);

  const [shipping, setShipping] = useState(saved.shippingAddress || EMPTY);
  const [billing, setBilling] = useState(
    saved.billingAddress || { name: "", line1: "", phone: "" }
  );
  const [same, setSame] = useState(true);
  const [payment, setPayment] = useState(saved.paymentMethod || "debitCard");
  const [busy, setBusy] = useState(false);
  const [placed, setPlaced] = useState(false);
  const total = formatPrice(cartTotal(cartItems));
  const soldOut =
    cartItems.length === 0 || cartItems.some((item) => item.inStock <= 0);

  // Connects an input to the shipping or the billing address
  const bind = (address, set) => (name) => ({
    name,
    value: address[name],
    onChange: (e) => set({ ...address, [name]: e.target.value }),
  });
  const ship = bind(shipping, setShipping);
  const bill = bind(billing, setBilling);
  const india = shipping.country === "IN";

  const onSubmit = async (e) => {
    e.preventDefault();
    const checkout = {
      shippingAddress: shipping,
      billingAddress: same ? shipping : billing,
      paymentMethod: payment,
    };
    dispatch({ type: "SAVE_CHECKOUT", payload: checkout });

    if (payment !== "COD") {
      navigate("/payment");
      return;
    }

    setBusy(true);
    try {
      const orderId = await placeOrder({ user, cartItems, ...checkout });
      setPlaced(true);
      navigate("/order-success", { replace: true, state: { orderId } });
      dispatch({ type: "CLEAR_CART" });
    } catch {
      toast.error("Your order was not saved. Please try again.");
      setBusy(false);
    }
  };

  if (placed) return <Loading />;

  return (
    <form
      onSubmit={onSubmit}
      className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-20"
    >
      <div>
        <h1 className="mb-6 text-[28px] font-medium md:text-[32px]">Checkout</h1>

        <h2 className="mb-5 text-xl font-medium">1. Shipping address</h2>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Full name" autoComplete="name" required {...ship("name")} />
          <Field
            label="Phone"
            type="tel"
            autoComplete="tel"
            pattern="[0-9+ \-]{10,16}"
            title="Phone number with at least 10 digits"
            required
            {...ship("phone")}
          />
          <Field
            label="Address line 1"
            autoComplete="address-line1"
            className="sm:col-span-2"
            required
            {...ship("line1")}
          />
          <Field
            label="Address line 2 (optional)"
            autoComplete="address-line2"
            className="sm:col-span-2"
            {...ship("line2")}
          />
          <Field label="City" autoComplete="address-level2" required {...ship("city")} />
          <Field
            label="PIN code"
            autoComplete="postal-code"
            inputMode={india ? "numeric" : undefined}
            pattern={india ? "[0-9]{6}" : undefined}
            title={india ? "PIN code with 6 digits" : undefined}
            required
            {...ship("pin_code")}
          />
          {india ? (
            <Field
              label="State"
              as="select"
              autoComplete="address-level1"
              required
              {...ship("state")}
            >
              <option value="">Choose a state</option>
              {STATES.map((name) => (
                <option key={name}>{name}</option>
              ))}
            </Field>
          ) : (
            <Field
              label="State or region"
              autoComplete="address-level1"
              required
              {...ship("state")}
            />
          )}
          <Field
            label="Country"
            as={CountryDropdown}
            valueType="short"
            priorityOptions={["IN"]}
            required
            name="country"
            value={shipping.country}
            onChange={(country) => setShipping({ ...shipping, country, state: "" })}
          />
        </div>

        <label className="mt-6 flex cursor-pointer items-center gap-3">
          <input
            type="checkbox"
            checked={same}
            onChange={(e) => setSame(e.target.checked)}
            className="size-5 accent-ink"
          />
          Billing address is the same as shipping
        </label>

        {!same && (
          <fieldset className="mt-8 grid gap-5 sm:grid-cols-2">
            <legend className="float-left mb-0 text-xl font-medium sm:col-span-2">
              Billing address
            </legend>
            <Field label="Billing name" required {...bill("name")} />
            <Field label="Billing phone" type="tel" required {...bill("phone")} />
            <Field
              label="Billing address"
              className="sm:col-span-2"
              required
              {...bill("line1")}
            />
          </fieldset>
        )}

        <fieldset className="mt-12">
          <legend className="mb-5 text-xl font-medium">2. Payment</legend>
          <div className="space-y-2">
            {PAYMENTS.map(([value, label, text, Icon]) => (
              <label
                key={value}
                className="flex cursor-pointer items-center gap-4 rounded-lg border border-edge p-4 hover:border-ink has-checked:border-ink has-checked:ring-1 has-checked:ring-ink"
              >
                <input
                  type="radio"
                  name="payment"
                  value={value}
                  checked={payment === value}
                  onChange={() => setPayment(value)}
                  className="size-5 accent-ink"
                />
                <span className="flex-1">
                  <span className="block font-medium">{label}</span>
                  <span className="block text-sm text-mute">{text}</span>
                </span>
                <Icon size={20} strokeWidth={1.5} aria-hidden />
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <aside className="lg:sticky lg:top-12 lg:self-start">
        <h2 className="mb-5 text-xl font-medium">Your order</h2>
        <OrderItems items={cartItems} />
        <label className="mt-6 flex cursor-pointer items-start gap-3 text-sm">
          <input type="checkbox" required className="size-5 shrink-0 accent-ink" />
          <span>
            I agree to the{" "}
            <a
              href="/terms"
              target="_blank"
              rel="noreferrer"
              className="font-medium underline underline-offset-3"
            >
              terms &amp; conditions
            </a>
          </span>
        </label>
        {soldOut && (
          <p role="alert" className="mt-4 text-sm font-medium text-sale">
            A product in your cart is sold out. Remove it in the cart first.
          </p>
        )}
        <Button type="submit" className="mt-6 w-full" disabled={busy || soldOut}>
          {busy
            ? "Placing your order…"
            : payment === "COD"
            ? `Place order, ${total}`
            : "Continue to payment"}
        </Button>
      </aside>
    </form>
  );
}

function Shipping() {
  return (
    <CheckoutLayout back="/cart" backText="Back to cart">
      <CheckoutForm />
    </CheckoutLayout>
  );
}

export default Shipping;
