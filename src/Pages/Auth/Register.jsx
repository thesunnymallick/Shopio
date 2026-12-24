import React, { useState } from "react";
import { Link } from "react-router-dom";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../Firebase/config";
import Button from "../../Components/ui/Button";
import Field from "../../Components/ui/Field";
import AuthLayout from "./AuthLayout";
import useAuthForm from "./useAuthForm";

function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const { busy, error, setError, run, withGoogle } = useAuthForm();

  const onSubmit = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError("The two passwords are not the same.");
      return;
    }
    // Firebase also logs the new person in
    run(
      () => createUserWithEmailAndPassword(auth, email, password),
      "Your account is ready"
    );
  };

  return (
    <AuthLayout
      title="Create account"
      text="Follow your orders and write reviews."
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
          hint="At least 6 characters"
          type="password"
          autoComplete="new-password"
          minLength={6}
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <Field
          className="mt-4 mb-6"
          label="Password again"
          type="password"
          autoComplete="new-password"
          minLength={6}
          required
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />
        <Button type="submit" disabled={busy} className="w-full">
          {busy ? "Please wait…" : "Create account"}
        </Button>
      </form>
      <p className="mt-6 text-center">
        Already have an account?{" "}
        <Link to="/login" className="font-medium underline underline-offset-3">
          Log in
        </Link>
      </p>
    </AuthLayout>
  );
}

export default Register;
