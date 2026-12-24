import React, { useState } from "react";
import { Link } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../Firebase/config";
import Button from "../../Components/ui/Button";
import Field from "../../Components/ui/Field";
import AuthLayout from "./AuthLayout";
import useAuthForm from "./useAuthForm";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { busy, error, run, withGoogle } = useAuthForm();

  const onSubmit = (e) => {
    e.preventDefault();
    run(
      () => signInWithEmailAndPassword(auth, email, password),
      "You are logged in"
    );
  };

  return (
    <AuthLayout
      title="Log in"
      text="See your orders and check out faster."
      error={error}
      busy={busy}
      onGoogle={withGoogle}
    >
      <form onSubmit={onSubmit}>
        <Field
          label="Email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Field
          className="mt-4"
          label="Password"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <Link
          to="/resetpassword"
          className="mt-3 mb-6 inline-block text-sm font-medium text-mute underline underline-offset-3 hover:text-ink"
        >
          Forgot password?
        </Link>
        <Button type="submit" disabled={busy} className="w-full">
          {busy ? "Please wait…" : "Log in"}
        </Button>
      </form>
      <p className="mt-6 text-center">
        New to Shop.io?{" "}
        <Link
          to="/register"
          className="font-medium underline underline-offset-3"
        >
          Create account
        </Link>
      </p>
    </AuthLayout>
  );
}

export default Login;
