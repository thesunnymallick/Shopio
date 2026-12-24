import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FiLock, FiTrash2 } from "react-icons/fi";
import useProducts from "../../Components/CustomHooks/useProducts";
import Button from "../../Components/ui/Button";
import Message from "../../Components/ui/Message";
import Photo from "../../Components/ui/Photo";
import Quantity from "../../Components/ui/Quantity";
import Similar from "../../Components/ui/Similar";
import { categoryLabel } from "../../utils/categories";
import { formatPrice } from "../../utils/formatPrice";
import { cartTotal } from "../../utils/orders";

function Cart() {
  const { cartItems } = useSelector((state) => state.cart);
  const { isAuthauthenticate } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  useProducts(); // brings the newest price and stock into the cart

  if (cartItems.length === 0) {
    return (
      <main className="tw">
        <Message
          title="Your cart is empty"
          text="When you add a product, you will see it here."
          actions={[["Shop all products", "/products"]]}
        />
      </main>
    );
  }

  const total = formatPrice(cartTotal(cartItems));
  const soldOut = cartItems.some((item) => item.inStock <= 0);

  const checkout = () => {
    if (isAuthauthenticate) {
      navigate("/shipping");
    } else {
      // Come back to the cart after the log in
      dispatch({ type: "SAVE_PERVIOUS_URL", payload: "/cart" });
      navigate("/login");
    }
  };

  return (
    <main className="tw mx-auto max-w-[1200px] bg-white px-4 pt-8 pb-16 md:px-12 md:pt-12">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-16">
        <section>
          <h1 className="mb-2 text-[28px] font-medium md:text-[32px]">Cart</h1>
          <ul className="m-0 p-0">
            {cartItems.map((item) => (
              <li
                key={item.id}
                className="flex gap-4 border-b border-line py-6 md:gap-6"
              >
                <Link to={`/productDetails/${item.id}`} aria-label={item.name}>
                  <Photo
                    product={item}
                    sizes="(min-width: 768px) 160px, 104px"
                    className="size-[104px] md:size-40"
                  />
                </Link>
                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex justify-between gap-4 font-medium">
                    <Link
                      to={`/productDetails/${item.id}`}
                      className="line-clamp-2 hover:underline"
                    >
                      {item.name}
                    </Link>
                    <p>{formatPrice(item.price * item.cartQuantity)}</p>
                  </div>
                  <p className="text-sm text-mute">
                    {categoryLabel(item.category)}
                    {item.cartQuantity > 1 && `, ${formatPrice(item.price)} each`}
                  </p>
                  {item.inStock <= 0 && (
                    <p className="mt-1 text-sm font-medium text-sale">
                      Sold out. Remove it to continue.
                    </p>
                  )}
                  <div className="mt-auto flex items-center gap-2 pt-4">
                    <Quantity
                      name={item.name}
                      value={item.cartQuantity}
                      max={item.inStock}
                      onChange={(quantity) =>
                        dispatch({
                          type: "SET_QUANTITY",
                          payload: { id: item.id, quantity },
                        })
                      }
                    />
                    <button
                      type="button"
                      aria-label={`Remove ${item.name}`}
                      onClick={() =>
                        dispatch({ type: "REMOVE_FROM_CART", payload: item })
                      }
                      className="rounded-full p-3 hover:bg-cloud"
                    >
                      <FiTrash2 size={20} strokeWidth={1.5} aria-hidden />
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="lg:sticky lg:top-20 lg:self-start">
          <h2 className="mb-5 text-2xl font-medium">Summary</h2>
          <dl className="m-0 space-y-3">
            <div className="flex justify-between">
              <dt>Subtotal</dt>
              <dd className="m-0">{total}</dd>
            </div>
            <div className="flex justify-between">
              <dt>Shipping</dt>
              <dd className="m-0">Free</dd>
            </div>
            <div className="flex justify-between border-y border-line py-4 font-medium">
              <dt>Total</dt>
              <dd className="m-0">{total}</dd>
            </div>
          </dl>
          <Button className="mt-6 w-full" disabled={soldOut} onClick={checkout}>
            Checkout
          </Button>
          <p className="mt-4 flex items-center justify-center gap-2 text-sm text-mute">
            <FiLock size={16} aria-hidden />
            Secure checkout
          </p>
        </section>
      </div>

      <Similar to={cartItems} />
    </main>
  );
}

export default Cart;
