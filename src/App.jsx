import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

//ALL Components
import Header from "./Components/Header/Header";
import Footer from "./Components/Footer/Footer";
import { AdminRouteLink } from "./Components/AdminRoute/AdminRoute";

import Loading from "./Components/ui/Loading";
import Toasts from "./Components/ui/Toasts";
import useAuthListener from "./Components/CustomHooks/useAuthListener";
import useCountVisits from "./Components/CustomHooks/useCountVisits";
import { pageSeo, useSeo } from "./utils/seo";

// The home page is in the first download. Every other page is downloaded when
// someone opens it, so the site starts faster.
import Home from "./Pages/Home/Home";

const Login = lazy(() => import("./Pages/Auth/Login"));
const Register = lazy(() => import("./Pages/Auth/Register"));
const Resetpassword = lazy(() => import("./Pages/Auth/Resetpassword"));
const Admin = lazy(() => import("./Pages/Admin/Admin"));
const Products = lazy(() => import("./Pages/Products/Products"));
const ProductsDetails = lazy(() => import("./Pages/Products/ProductsDetails"));
const Cart = lazy(() => import("./Pages/Cart/Cart"));
const Shipping = lazy(() => import("./Pages/Checkout/Shipping"));
const Payment = lazy(() => import("./Pages/Payment/Payment"));
const PaymentSuccessed = lazy(() => import("./Pages/Payment/PaymentSuccessed"));
const OrderHistory = lazy(() => import("./Pages/Order/OrderHistory"));
const OrderDetails = lazy(() => import("./Pages/Order/OrderDetails"));
const ReviewProduct = lazy(() => import("./Pages/Order/ReviewProduct"));
const ReviewSubmit = lazy(() => import("./Pages/Order/ReviewSubmit"));
const Contact = lazy(() => import("./Pages/Contact/Contact"));
const About = lazy(() => import("./Pages/About/About"));
const Privacy = lazy(() => import("./Pages/Info/Privacy"));
const Terms = lazy(() => import("./Pages/Info/Terms"));
const NotFound = lazy(() => import("./Components/NotFound/NotFound"));

// These pages fill the whole screen, without header and footer
const FULL_SCREEN =
  /^\/(login|register|resetpassword|shipping|payment|admin(\/.*)?)\/?$/i;

function Pages() {
  const { pathname, search, hash } = useLocation();
  const fullScreen = FULL_SCREEN.test(pathname);

  useAuthListener();
  useCountVisits();
  useSeo(pageSeo(pathname));

  // Start each new page at the top
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, search, hash]);

  return (
    <>
      {!fullScreen && <Header />}
      <Toasts />
      <Suspense fallback={<main className="tw"><Loading /></main>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/resetpassword" element={<Resetpassword />} />
          <Route
            path="/admin/*"
            element={
              <AdminRouteLink>
                <Admin />
              </AdminRouteLink>
            }
          />
          <Route path="/products" element={<Products />} />
          <Route path="/productDetails/:id" element={<ProductsDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/shipping" element={<Shipping />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/order-success" element={<PaymentSuccessed />} />
          <Route path="/order-history" element={<OrderHistory />} />
          <Route path="/order-details/:id" element={<OrderDetails />} />
          <Route path="/product-review/:id" element={<ReviewProduct />} />
          <Route path="/review-submit" element={<ReviewSubmit />} />

          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      {!fullScreen && <Footer />}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Pages />
    </BrowserRouter>
  );
}

export default App;
