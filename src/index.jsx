import React from "react";
import ReactDOM from "react-dom/client";

import "@fontsource/bebas-neue/latin-400.css";
import "@fontsource-variable/inter/wght.css";
import "./style/tailwind.css";
import App from "./App";

import store from "./Redux/store";
import { Provider } from "react-redux";

// After a new version is online, an open tab can ask for a page file that is
// gone. Load the site again then, but not more than once in 10 seconds.
window.addEventListener("vite:preloadError", () => {
  const last = Number(sessionStorage.getItem("reloadedAt"));
  if (Date.now() - last < 10000) return;
  sessionStorage.setItem("reloadedAt", Date.now());
  window.location.reload();
});

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
);
