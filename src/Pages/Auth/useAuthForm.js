import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { toast } from "../../utils/toast";
import { auth } from "../../Firebase/config";
import { authError } from "../../utils/authError";

// Shared by the log in and create account pages
export default function useAuthForm() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { perviousUrl } = useSelector((state) => state.cart);

  // Runs a Firebase call, then sends the person back to the cart or home
  const run = async (action, message) => {
    setBusy(true);
    setError("");
    try {
      await action();
      toast.success(message);
      navigate(perviousUrl.includes("cart") ? "/cart" : "/");
    } catch (e) {
      setError(authError(e));
      setBusy(false);
    }
  };

  const withGoogle = () =>
    run(
      () => signInWithPopup(auth, new GoogleAuthProvider()),
      "You are logged in"
    );

  return { busy, error, setError, run, withGoogle };
}
