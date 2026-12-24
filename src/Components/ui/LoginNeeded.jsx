import React from "react";
import { useSelector } from "react-redux";
import Loading from "./Loading";
import Message from "./Message";

// Shows its content only to people who are logged in
function LoginNeeded({ children }) {
  const { isReady, isAuthauthenticate } = useSelector((state) => state.auth);

  if (!isReady) return <main className="tw"><Loading /></main>;
  if (!isAuthauthenticate) {
    return (
      <main className="tw">
        <Message
          title="Log in to see this page"
          text="Your orders are saved in your account."
          actions={[
            ["Log in", "/login"],
            ["Create account", "/register"],
          ]}
        />
      </main>
    );
  }
  return children;
}

export default LoginNeeded;
