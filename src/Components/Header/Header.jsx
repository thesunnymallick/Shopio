import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { signOut } from "firebase/auth";
import { toast } from "../../utils/toast";
import { FiMenu, FiSearch, FiShoppingBag, FiUser } from "react-icons/fi";
import { auth } from "../../Firebase/config";
import { CATEGORIES, categoryUrl } from "../../utils/categories";
import AdminRoute from "../AdminRoute/AdminRoute";
import Avatar from "../ui/Avatar";
import Logo from "../ui/Logo";
import MobileNavBar from "./MobileNavBar";
import SearchPanel from "./SearchPanel";

const ICON = { size: 24, strokeWidth: 1.5, "aria-hidden": true };

function CartLink({ clear }) {
  const count = useSelector((state) => state.cart.cartItems.length);

  return (
    <Link
      to="/cart"
      aria-label={`Cart, ${count} ${count === 1 ? "product" : "products"}`}
      className="relative p-2.5"
    >
      <FiShoppingBag {...ICON} />
      {count > 0 && (
        <span
          key={count} // a new number makes the badge pop
          className={`absolute top-0.5 right-0.5 min-w-[18px] animate-pop rounded-full transition-colors duration-300 px-1 text-center text-[11px] leading-[18px] font-medium ${
            clear ? "bg-white text-ink" : "bg-ink text-white"
          }`}
        >
          {count}
        </span>
      )}
    </Link>
  );
}

function AccountMenu({ onLogout }) {
  const { isAuthauthenticate, userName, userEmail, userPhoto } = useSelector(
    (state) => state.auth
  );
  const [open, setOpen] = useState(false);
  const box = useRef(null);

  // Close with a click outside or the Escape key
  useEffect(() => {
    if (!open) return undefined;
    const onClick = (e) => !box.current?.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (!isAuthauthenticate) {
    return (
      <Link to="/login" aria-label="Log in" className="p-2.5">
        <FiUser {...ICON} />
      </Link>
    );
  }

  const item = "block w-full px-5 py-2.5 text-left hover:bg-cloud";
  const close = () => setOpen(false);

  return (
    <div ref={box} className="relative">
      <button
        type="button"
        aria-label="Your account"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="block p-2.5"
      >
        <Avatar photo={userPhoto} className="size-6">
          <FiUser {...ICON} />
        </Avatar>
      </button>
      {open && (
        <div className="absolute top-full right-0 z-40 w-60 origin-top-right animate-drop border border-line bg-white py-2 text-ink">
          <p className="truncate border-b border-line px-5 pt-1 pb-3 text-sm text-mute">
            {userName || userEmail}
          </p>
          <Link to="/order-history" onClick={close} className={`mt-2 ${item}`}>
            My orders
          </Link>
          <AdminRoute>
            <Link to="/admin/dashboard" onClick={close} className={item}>
              Admin
            </Link>
          </AdminRoute>
          <button
            type="button"
            onClick={() => {
              close();
              onLogout();
            }}
            className={item}
          >
            Log out
          </button>
        </div>
      )}
    </div>
  );
}

// True when the small bar with the shipping text (36px) has scrolled away
function useScrolled() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const check = () => setScrolled(window.scrollY > 40);
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, []);

  return scrolled;
}

function Header() {
  const navigate = useNavigate();
  const { pathname, search } = useLocation();
  // Menu for phones and tablets: "open", "closing" while it slides out, or ""
  const [menu, setMenu] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);

  // On the home page the header lies on the hero photo and is see-through
  // until you scroll. On every page it stays on screen while you scroll; the
  // small bar with the shipping text slides away.
  const onHero = pathname === "/";
  const clear = !useScrolled() && onHero;

  const onLogout = () => {
    setMenu("closing");
    signOut(auth)
      .then(() => {
        toast.success("You are logged out");
        navigate("/login");
      })
      .catch(() =>
        toast.error("You are still logged in. Please try again.")
      );
  };

  const params = new URLSearchParams(search);
  const searched = (pathname === "/products" && params.get("q")) || "";
  const links = [
    { to: "/products", label: "All products", value: null },
    ...CATEGORIES.map((c) => ({ ...c, to: categoryUrl(c.value) })),
  ];

  return (
    <>
      <header
        className={`tw sticky top-0 z-40 transition-[color] duration-300 ease-out lg:-top-9 ${
          clear ? "text-white [&_:focus-visible]:outline-white" : ""
        } ${onHero ? "-mb-[61px] lg:-mb-[101px]" : ""}`}
      >
        {/* The white background is its own layer, so it fades in smoothly */}
        <div
          aria-hidden
          className={`absolute inset-0 -z-10 border-b border-line bg-white transition-opacity duration-300 ease-out ${
            clear ? "opacity-0" : ""
          }`}
        >
          <div className="hidden h-9 bg-cloud lg:block" />
        </div>

        <div className="hidden text-xs font-medium lg:block">
          <div className="mx-auto flex h-9 max-w-[1920px] items-center justify-between px-12">
            <p>Free shipping on orders over ₹200</p>
            <nav aria-label="Help" className="flex gap-6">
              <Link to="/order-history" className="hover:text-mute">
                My orders
              </Link>
              <Link to="/contact" className="hover:text-mute">
                Contact
              </Link>
              <Link to="/about" className="hover:text-mute">
                About
              </Link>
            </nav>
          </div>
        </div>

        <div className="border-b border-transparent">
          <div className="mx-auto flex h-[60px] max-w-[1920px] items-center justify-between px-4 md:px-12 lg:h-16">
            <div className="xl:w-[270px]">
              <Logo />
            </div>

            <nav aria-label="Shop" className="hidden gap-5 lg:flex xl:gap-7">
              {links.map(({ to, label, value }) => {
                const active =
                  pathname === "/products" &&
                  !params.get("q") &&
                  params.get("category") === value;
                return (
                  <Link
                    key={label}
                    to={to}
                    aria-current={active ? "page" : undefined}
                    className={`relative py-1 font-medium after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:bg-current after:transition-transform after:duration-300 after:ease-out hover:after:scale-x-100 ${
                      active ? "" : "after:scale-x-0"
                    }`}
                  >
                    {label}
                  </Link>
                );
              })}
            </nav>

            <div className="-mr-2.5 flex items-center justify-end xl:w-[280px]">
              <button
                type="button"
                aria-haspopup="dialog"
                onClick={() => setSearchOpen(true)}
                className={`mr-2 hidden h-10 w-[130px] items-center gap-2 rounded-full px-3.5 transition-[background-color] duration-300 lg:flex xl:w-[160px] ${
                  clear ? "bg-white/15 hover:bg-white/25" : "bg-cloud hover:bg-line"
                }`}
              >
                <FiSearch size={20} strokeWidth={1.5} aria-hidden className="shrink-0" />
                <span className="sr-only">Search </span>
                <span
                  className={`truncate ${
                    clear ? "text-white/80" : searched ? "" : "text-mute"
                  }`}
                >
                  {searched || <span aria-hidden>Search</span>}
                </span>
              </button>
              <button
                type="button"
                aria-label="Search"
                onClick={() => setSearchOpen(true)}
                className="p-2.5 lg:hidden"
              >
                <FiSearch {...ICON} />
              </button>
              <div className="hidden lg:block">
                <AccountMenu onLogout={onLogout} />
              </div>
              <CartLink clear={clear} />
              <button
                type="button"
                aria-label="Open menu"
                onClick={() => setMenu("open")}
                className="p-2.5 lg:hidden"
              >
                <FiMenu {...ICON} />
              </button>
            </div>
          </div>
        </div>

        {menu && (
          <MobileNavBar
            links={links}
            closing={menu === "closing"}
            onClose={() => setMenu("closing")}
            onClosed={() => setMenu("")}
            onSearch={() => {
              setMenu("");
              setSearchOpen(true);
            }}
            onLogout={onLogout}
          />
        )}
      </header>

      {searchOpen && (
        <SearchPanel startText={searched} onClose={() => setSearchOpen(false)} />
      )}
    </>
  );
}

export default Header;
