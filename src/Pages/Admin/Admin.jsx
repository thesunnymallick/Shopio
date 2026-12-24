import React, { useEffect, useState } from "react";
import {
  Link,
  Navigate,
  NavLink,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { useSelector } from "react-redux";
import { signOut } from "firebase/auth";
import { toast } from "../../utils/toast";
import {
  FiBox,
  FiExternalLink,
  FiGrid,
  FiList,
  FiLogOut,
  FiMenu,
  FiUsers,
  FiX,
} from "react-icons/fi";
import { auth } from "../../Firebase/config";
import AddProduct from "../../Components/Admin/AddProduct";
import AdminOrderDetails from "../../Components/Admin/AdminOrderDetails";
import AllProduct from "../../Components/Admin/AllProduct";
import Dashboard from "../../Components/Admin/Dashboard";
import Users from "../../Components/Admin/Users";
import ViewOrder from "../../Components/Admin/ViewOrder";
import useFetchCollection from "../../Components/CustomHooks/useFetchCollection";
import Avatar from "../../Components/ui/Avatar";
import Logo from "../../Components/ui/Logo";

const ICON = { size: 20, strokeWidth: 1.5, "aria-hidden": true };
const ITEM =
  "flex h-12 w-full items-center gap-3 rounded-full px-3.5 font-medium hover:bg-cloud";

// "also" are the other addresses that belong to the same part
const LINKS = [
  { to: "/admin/dashboard", label: "Dashboard", Icon: FiGrid, also: [] },
  {
    to: "/admin/allproduct",
    label: "Products",
    Icon: FiBox,
    also: ["/admin/addproduct"],
  },
  {
    to: "/admin/vieworder",
    label: "Orders",
    Icon: FiList,
    also: ["/admin/order-details"],
  },
  { to: "/admin/users", label: "Users", Icon: FiUsers, also: [] },
];

function Menu({ newOrders }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { userName, userEmail, userPhoto } = useSelector((state) => state.auth);
  const name = userName || userEmail;

  const logOut = async () => {
    try {
      await signOut(auth);
      toast.success("You are logged out");
      navigate("/login");
    } catch {
      toast.error("You are still logged in. Please try again.");
    }
  };

  return (
    <>
      <nav aria-label="Admin" className="space-y-1">
        {LINKS.map(({ to, label, Icon, also }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `${ITEM} ${
                isActive || also.some((a) => pathname.startsWith(a))
                  ? "bg-cloud"
                  : ""
              }`
            }
          >
            <Icon {...ICON} />
            {label}
            {label === "Orders" && newOrders > 0 && (
              <span className="ml-auto rounded-full bg-ink px-2 text-xs leading-5 text-white">
                {newOrders}
                <span className="sr-only"> new</span>
              </span>
            )}
          </NavLink>
        ))}
      </nav>
      <div className="mt-auto space-y-1 pt-6">
        <Link to="/" className={ITEM}>
          <FiExternalLink {...ICON} />
          View store
        </Link>
        <button type="button" onClick={logOut} className={ITEM}>
          <FiLogOut {...ICON} />
          Log out
        </button>
        <div className="mt-4! flex items-center gap-3 border-t border-line px-3 pt-5">
          <Avatar photo={userPhoto}>
            <span
              aria-hidden
              className="flex size-10 shrink-0 items-center justify-center rounded-full bg-ink font-medium text-white uppercase"
            >
              {name?.[0]}
            </span>
          </Avatar>
          <div className="min-w-0 text-sm">
            <p className="truncate font-medium">{name}</p>
            <p className="text-mute">Owner</p>
          </div>
        </div>
      </div>
    </>
  );
}

function Admin() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false); // menu on phones
  const orders = useFetchCollection("orders");
  const newOrders = orders.data.filter((o) => o.orderStatus === "Placed").length;
  const props = { orders: orders.data, isLoading: orders.isLoading };

  useEffect(() => setOpen(false), [pathname]);

  return (
    <div className="tw min-h-dvh bg-white lg:pl-60">
      <aside className="fixed inset-y-0 left-0 hidden w-60 flex-col overflow-y-auto border-r border-line p-5 lg:flex">
        <div className="mt-3 mb-7 px-3">
          <Logo />
          <p className="text-sm text-mute">Admin</p>
        </div>
        <Menu newOrders={newOrders} />
      </aside>

      <header className="sticky top-0 z-30 flex h-[60px] items-center justify-between border-b border-line bg-white px-4 lg:hidden">
        <div className="flex items-center gap-3">
          <Logo />
          <span className="text-sm text-mute">Admin</span>
        </div>
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="-mr-2.5 p-2.5"
        >
          {open ? (
            <FiX size={24} strokeWidth={1.5} aria-hidden />
          ) : (
            <FiMenu size={24} strokeWidth={1.5} aria-hidden />
          )}
        </button>
      </header>
      {open && (
        <div className="fixed inset-x-0 top-[60px] bottom-0 z-30 flex flex-col overflow-y-auto bg-white p-4 lg:hidden">
          <Menu newOrders={newOrders} />
        </div>
      )}

      <main className="mx-auto max-w-[1500px] px-4 pt-6 pb-16 md:px-12 md:pt-10">
        <Routes>
          <Route path="dashboard" element={<Dashboard {...props} />} />
          <Route path="allproduct" element={<AllProduct />} />
          <Route path="addproduct/:id" element={<AddProduct />} />
          <Route path="vieworder" element={<ViewOrder {...props} />} />
          <Route path="users" element={<Users {...props} />} />
          <Route path="order-details/:id" element={<AdminOrderDetails />} />
          <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default Admin;
