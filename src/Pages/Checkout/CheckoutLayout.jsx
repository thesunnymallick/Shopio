import React, { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FiLock } from "react-icons/fi";
import useProducts from "../../Components/CustomHooks/useProducts";
import Loading from "../../Components/ui/Loading";
import Logo from "../../Components/ui/Logo";

const SaveAndLogin = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch({ type: "SAVE_PERVIOUS_URL", payload: "/cart" });
  }, [dispatch]);
  return <Navigate to="/login" replace />;
};

// Simple page frame without menu, so people can finish their order. Only for
// people who are logged in and have something in the cart.
function CheckoutLayout({ back, backText, children }) {
  const { isReady, isAuthauthenticate } = useSelector((state) => state.auth);
  const { cartItems } = useSelector((state) => state.cart);
  const { isLoading } = useProducts();
  // Only checked when the page opens: the cart also gets empty at the end,
  // when the order is placed and the thank you page is opening
  const [startedEmpty] = useState(cartItems.length === 0);

  if (isReady && !isAuthauthenticate) return <SaveAndLogin />;
  if (startedEmpty) return <Navigate to="/cart" replace />;

  return (
    <div className="tw min-h-dvh bg-white">
      <header className="border-b border-line">
        <div className="mx-auto flex h-[60px] max-w-[1920px] items-center justify-between gap-4 px-4 md:px-12 lg:h-16">
          <Logo />
          <p className="hidden items-center gap-2 font-medium sm:flex">
            <FiLock size={18} aria-hidden />
            Secure checkout
          </p>
          <Link to={back} className="font-medium underline underline-offset-3">
            {backText}
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-[1120px] px-4 pt-8 pb-16 md:pt-12">
        {isReady && !isLoading ? children : <Loading />}
      </main>
    </div>
  );
}

export default CheckoutLayout;
