import { useEffect } from "react";
import { useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { count, setCounting } from "../../utils/visits";
import { useIsAdmin } from "../AdminRoute/AdminRoute";

// Counts every page that a customer opens
export default function useCountVisits() {
  const { pathname } = useLocation();
  const isReady = useSelector((state) => state.auth.isReady);
  const isAdmin = useIsAdmin();

  useEffect(() => {
    // Wait until we know who it is, so the admin is not counted
    setCounting(isReady && !isAdmin);
    if (/^\/admin/i.test(pathname)) return;

    const names = ["visitors", "views"];
    if (/^\/productDetails\//i.test(pathname)) names.push("products");
    if (/^\/shipping/i.test(pathname)) names.push("checkouts");
    count(...names);
  }, [pathname, isReady, isAdmin]);
}
