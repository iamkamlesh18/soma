import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "../styles.css";

const redirectedPath = sessionStorage.getItem("soma.redirect");
if (redirectedPath) {
  sessionStorage.removeItem("soma.redirect");
  const base = import.meta.env.BASE_URL;
  const rootPath = new URL(base, window.location.origin).pathname;
  if (
    window.location.pathname === rootPath ||
    window.location.pathname === rootPath.slice(0, -1)
  ) {
    window.history.replaceState(
      null,
      "",
      `${base}${redirectedPath.replace(/^\//, "")}`,
    );
  }
}

createRoot(document.getElementById("root")).render(<App />);
