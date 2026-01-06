import "./utils/mock-auth0-context";
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

// Get or create root element for Auth0 ACUL
let rootElement = document.getElementById("root");

if (!rootElement) {
  // Create root element if it doesn't exist (Auth0 ACUL environment)
  rootElement = document.createElement("div");
  rootElement.id = "root";
  document.body.appendChild(rootElement);
}

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
