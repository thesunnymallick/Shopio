import React, { useState } from "react";
import { Link } from "react-router-dom";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "../../Firebase/config";
import Button from "../../Components/ui/Button";
import Field from "../../Components/ui/Field";
import { authError } from "../../utils/authError";
import AuthLayout from "./AuthLayout";

function Resetpassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await sendPasswordResetEmail(auth, email);
      setSent(true);
    } catch (err) {
      // Do not tell strangers which emails have an account
      if (err.code === "auth/user-not-found") setSent(true);
      else setError(authError(err));
    }
    setBusy(false);
  };

  return (
    <AuthLayout
      title={sent ? "Check your email" : "Reset password"}
      text={
        sent
          ? `If ${email} has an account, we sent a link to choose a new password. Look in the spam folder too.`
          : "Enter your email. We will send you a link to choose a new password."
      }
      error={error}
    >
      {sent ? (
        <Button to="/login" className="w-full">
          Back to log in
        </Button>
      ) : (
        <form onSubmit={onSubmit}>
          <Field
            label="Email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Button type="submit" disabled={busy} className="mt-6 w-full">
            {busy ? "Please wait…" : "Send link"}
          </Button>
          <p className="mt-6 text-center">
            <Link
              to="/login"
              className="font-medium underline underline-offset-3"
            >
              Back to log in
            </Link>
          </p>
        </form>
      )}
    </AuthLayout>
  );
}

export default Resetpassword;
