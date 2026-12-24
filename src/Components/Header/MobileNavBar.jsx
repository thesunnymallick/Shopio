import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { FiChevronRight, FiSearch, FiX } from "react-icons/fi";
import AdminRoute from "../AdminRoute/AdminRoute";
import Button from "../ui/Button";
import Logo from "../ui/Logo";

// Full screen menu for phones and tablets. It slides in from the right, and
// slides out before "onClosed" removes it.
function MobileNavBar({
  links,
  closing,
  onClose,
  onClosed,
  onSearch,
  onLogout,
}) {
  const { isAuthauthenticate, userName, userEmail } = useSelector(
    (state) => state.auth
  );

  // Stop the page behind from scrolling, and close with Escape
  useEffect(() => {
    const before = document.body.style.overflow;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = before;
      document.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const small = "flex h-11 items-center";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      onAnimationEnd={(e) => closing && e.target === e.currentTarget && onClosed()}
      className={`fixed inset-0 z-50 overflow-y-auto bg-white text-ink lg:hidden ${
        closing ? "animate-slide-out" : "animate-slide-in"
      }`}
    >
      <div className="flex h-[60px] items-center justify-between border-b border-line px-4">
        <Logo onClick={onClose} />
        <button
          type="button"
          aria-label="Close menu"
          autoFocus
          onClick={onClose}
          className="-mr-2.5 p-2.5"
        >
          <FiX size={24} strokeWidth={1.5} aria-hidden />
        </button>
      </div>

      <div className="p-4 pb-8">
        <button
          type="button"
          onClick={onSearch}
          className="flex h-12 w-full items-center gap-2 rounded-full bg-cloud px-3.5 text-mute"
        >
          <FiSearch size={20} strokeWidth={1.5} aria-hidden className="text-ink" />
          Search products
        </button>

        <nav aria-label="Shop" className="mt-4">
          {links.map(({ to, label }) => (
            <Link
              key={label}
              to={to}
              onClick={onClose}
              className="flex h-14 items-center justify-between text-2xl font-medium"
            >
              {label}
              <FiChevronRight size={24} strokeWidth={1.5} aria-hidden />
            </Link>
          ))}
        </nav>

        <nav aria-label="Help" className="mt-4 border-t border-line pt-3">
          <Link to="/order-history" onClick={onClose} className={small}>
            My orders
          </Link>
          <Link to="/contact" onClick={onClose} className={small}>
            Contact
          </Link>
          <Link to="/about" onClick={onClose} className={small}>
            About
          </Link>
          <AdminRoute>
            <Link to="/admin/dashboard" onClick={onClose} className={small}>
              Admin
            </Link>
          </AdminRoute>
        </nav>

        {isAuthauthenticate ? (
          <div className="mt-6">
            <p className="mb-3 truncate text-sm text-mute">
              Logged in as {userName || userEmail}
            </p>
            <Button variant="outline" className="w-full" onClick={onLogout}>
              Log out
            </Button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-2 gap-2">
            <Button to="/login" className="px-4!" onClick={onClose}>
              Log in
            </Button>
            <Button
              to="/register"
              variant="outline"
              className="px-4!"
              onClick={onClose}
            >
              Create account
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

export default MobileNavBar;
