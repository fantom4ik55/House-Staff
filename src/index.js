import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { initImageFallback } from "./utils/imageFallback";
import "./index.css";

initImageFallback(); // ← глобальная заглушка для всех <img>

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <BrowserRouter basename="/House-Staff">
      <App />
    </BrowserRouter>
  </React.StrictMode>
);